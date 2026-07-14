import axios from "axios"
import { useEffect, useState } from "react"
import { Alert, Button, Col, Form, Row } from "react-bootstrap"
import { Link, useNavigate, useParams } from "react-router-dom"
import Aside from "../templates/Aside"

const EditProduct = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    inStock: '',
    categoryId: '',
  });

  const fetchUser = async () => {
    const loginUserString = localStorage.getItem("account");

    if (!loginUserString) {
      navigate("/login");
      return;
    }


    const loginUser = JSON.parse(loginUserString);
    if (loginUser && loginUser.uRole === 'customer') {
      setError("You can not permission access")
      return;
    }
  };

  useEffect(() => {
    fetchUser()
  }, [])



  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesRes, productRes] = await Promise.all([
          axios.get("http://localhost:3005/categories"),
          axios.get(`http://localhost:3005/products/${id}`)
        ]);

        setCategories(categoriesRes.data);

        if (productRes.data) {
          setFormData({
            name: productRes.data.name,
            price: productRes.data.price,
            inStock: productRes.data.inStock,
            categoryId: productRes.data.categoryId
          });
        }
      } catch (error) {
        console.error("Error loading product or categories data:", error);
        setError("Failed to fetch product details. Please check your server connection!");
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedProduct = {
      name: formData.name,
      price: parseFloat(formData.price) || 0,
      inStock: parseInt(formData.inStock) || 0,
      categoryId: formData.categoryId
    };

    try {
      const response = await axios.put(`http://localhost:3005/products/${id}`, updatedProduct);
      if (response.data) {
        navigate('/dashboard');
      }
    } catch (err) {
      console.error("Error updating product:", err);
      setError("Failed to update product. Please try again!");
    }
  };

  if (error) {
    return (
      <div>
        <Row>
          <Col md={3}>
            <Aside />
          </Col>
          <Col md={9}>
            <div>{error}</div>
          </Col>
        </Row>
      </div>)
  }

  return (
    <>
      <Col md={3}>
        <Aside />
      </Col>
      <Col md={9}>
        <div className="text-start">
          <Link to='/dashboard'>Back</Link>
        </div>
        <hr />

        {/* Tiêu đề trang xác định trạng thái Edit */}
        <h3 className="mb-4">Edit Product (ID: {id})</h3>

        <Form onSubmit={handleSubmit}>
          {/* Product Name */}
          <Form.Group className="mb-3" controlId="productName">
            <Form.Label>Product Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter book title..."
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {/* Product Price */}
          <Form.Group className="mb-3" controlId="productPrice">
            <Form.Label>Price ($)</Form.Label>
            <Form.Control
              type="number"
              step="0.01"
              placeholder="Enter price..."
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {/* Stock Quantity */}
          <Form.Group className="mb-3" controlId="productStock">
            <Form.Label>Stock Quantity</Form.Label>
            <Form.Control
              type="number"
              placeholder="Enter stock quantity..."
              name="inStock"
              value={formData.inStock}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {/* Category Select */}
          <Form.Group className="mb-3" controlId="productCategory">
            <Form.Label>Category</Form.Label>
            <Form.Select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              required
            >
              <option value="" disabled>-- Select Category --</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* Submit Button */}
          <Button variant="success" type="submit" className="mb-3">
            Update Product
          </Button>
        </Form>
      </Col>
    </>
  )
}

export default EditProduct;

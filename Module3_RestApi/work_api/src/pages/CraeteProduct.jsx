import axios from "axios"
import { useEffect, useState } from "react"
import { Alert, Button, Col, Form, Row } from "react-bootstrap"
import { Link, useNavigate } from "react-router-dom"
import Aside from "../templates/Aside"

const CraeteProduct = () => {
  const navigate = useNavigate()
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    inStock: '',
    categoryId: '', // Mặc định chọn danh mục đầu tiên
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


  const fetchCategory = async () => {
    try {
      const response = await axios.get("http://localhost:3005/categories");
      setCategories(response.data); // Lưu dữ liệu API vào state

      // Nếu có dữ liệu trả về, chọn mặc định category đầu tiên cho form
      if (response.data && response.data.length > 0) {
        setFormData(prev => ({ ...prev, categoryId: response.data[0].id }));
      }
    } catch (error) {
      console.error("Lỗi khi tải danh mục:", error);
      setError("Không thể tải danh sách danh mục. Vui lòng kiểm tra lại server!");
    }
  };

  useEffect(() => {
    fetchUser()
    fetchCategory();
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newProduct = {
      name: formData.name,
      price: parseFloat(formData.price) || 0,
      inStock: parseInt(formData.inStock) || 0,
      categoryId: formData.categoryId
    };

    try {
      const response = await axios.post("http://localhost:3005/products", newProduct);
      if (response.data) {
        navigate('/dashboard');

      }
    } catch (err) {
      console.error("Error creating product:", err);
      setError("Failed to create product. Please try again!");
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
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* Submit Button */}
          <Button variant="primary" type="submit" className="mb-3">
            Create Product
          </Button>
        </Form>
      </Col>
    </>)
}

export default CraeteProduct

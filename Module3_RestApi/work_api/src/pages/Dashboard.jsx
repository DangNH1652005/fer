import axios from "axios"
import { useEffect, useState } from "react"
import { Button, Col, Container, Row, Table } from "react-bootstrap"
import { Link, useNavigate } from "react-router-dom"
import Aside from "../templates/Aside"

const Dashboard = () => {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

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

  const fetchData = async () => {
    try {
      const [productRes, categoryRes] = await Promise.all([
        axios.get("http://localhost:3005/products"),
        axios.get("http://localhost:3005/categories"),
      ]);

      setProducts(productRes.data);
      setCategories(categoryRes.data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    fetchUser();
  }, [navigate])

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3005/products/${id}`);
      setProducts(products.filter(product => product.id !== id));
    } catch (err) {
      console.error("Error deleting product:", err);
      alert("Failed to delete the product!");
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

        <h4 className="text-center">Product List</h4>

        <div className="text-end mb-3">
          <Link to="/add-product">+ Add new</Link>
        </div>
        <Table striped bordered hover>
          <thead>
            <tr>
              <td>Id</td>
              <td>Name</td>
              <td>Price</td>
              <td>In stock</td>
              <td>Category</td>
              <td>Actions</td>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const category = categories.find(
                (c) => c.id === product.categoryId
              )
              return (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.name}</td>
                  <td>{product.price}</td>
                  <td>{product.inStock}</td>
                  <td>{category.name}</td>
                  <td className="d-flex gap-3">
                    <Link
                      to={`/edit-product/${product.id}`}
                      className="btn btn-warning btn-sm"
                    >
                      Edit
                    </Link>

                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </Button>               </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </Col>
    </>
  )
}

export default Dashboard

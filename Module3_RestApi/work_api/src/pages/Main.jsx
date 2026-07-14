import axios from "axios";
import { useEffect, useState } from "react"
import { Button, Card, Col, Container, Form, ListGroup, ListGroupItem, Row } from "react-bootstrap"
import Aside from "../templates/Aside"

const Main = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    try {
      const getProducts = async () => {
        const result = await axios.get("http://localhost:3005/products/?continued=true");
        setProducts(result?.data);
      }
      getProducts()
    } catch (error) {
      console.log(error);
    }
  }, [])

  return (
    <>
      <Col md={9}>
        <Container fluid>
          <Row>
            <Col md={{ span: 8, offset: 2 }} className="mt-3 mb-2">
              <Form.Group>
                <Form.Control placeholder={"Enter product name"} />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            hello
          </Row>
          <Row>
            {
              products?.map(({ id, name, price, inStock, categoryId, images }) => (
                <Col key={id} xs={12} sm={6} md={4} lg={3}>
                  <Card style={{ width: "100%" }}>
                    <Card.Img src={`images/${images[0]}`} />
                    <Card.Title>{name}</Card.Title>
                    <ListGroup variant="flush">
                      <ListGroup.Item>Price: {price}</ListGroup.Item>
                      <ListGroup.Item>In Stock: {inStock}</ListGroup.Item>
                      <ListGroup.Item>Category: {categoryId}</ListGroup.Item>
                      <ListGroup.Item>
                        <Button variant={'secondary'}>Detail</Button>
                        <Button variant={'success'}>Buy Now</Button>
                      </ListGroup.Item>
                    </ListGroup>
                  </Card>
                </Col>
              ))
            }
          </Row>
        </Container>
      </Col>

      <Col md={3}>
        <Aside />
      </Col>
    </>
  )
}

export default Main

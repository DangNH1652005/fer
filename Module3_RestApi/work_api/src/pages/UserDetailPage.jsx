import axios from "axios";
import { useEffect, useState } from "react";
import { Card, Col, ListGroup, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Aside from "../templates/Aside";

export const UserDetailPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const loginUserString = localStorage.getItem("account");

      if (!loginUserString) {
        navigate("/login");
        return;
      }

      const loginUser = JSON.parse(loginUserString);
      const response = await axios.get(
        `http://localhost:3005/users/${loginUser.uId}`
      );

      setUser(response.data);
    };

    fetchUser();
  }, [navigate]);



  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <Row>
        <Col md={9}>
          <Card>
            <Card.Header>
              <h4 className="mb-0">User Information</h4>
            </Card.Header>

            <ListGroup variant="flush">
              <ListGroup.Item>
                <strong>Full Name:</strong> {user.fullname}
              </ListGroup.Item>

              <ListGroup.Item>
                <strong>Email:</strong> {user.email}
              </ListGroup.Item>

              <ListGroup.Item>
                <strong>Role:</strong> {user.role}
              </ListGroup.Item>

              <ListGroup.Item>
                <strong>Gender:</strong> {user.gender}
              </ListGroup.Item>

              <ListGroup.Item>
                <strong>Date of Birth:</strong> {user.dob}
              </ListGroup.Item>

              <ListGroup.Item>
                <strong>City:</strong> {user.city}
              </ListGroup.Item>

              <ListGroup.Item>
                <strong>Address:</strong> {user.address}
              </ListGroup.Item>

              <ListGroup.Item>
                <strong>Favorites:</strong>{" "}
                {user.favorites.join(", ")}
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>

        <Col md={3}>
          <Aside />
        </Col>
      </Row>
    </div>
  )
}

export default UserDetailPage;


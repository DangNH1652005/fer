import axios from "axios";
import { useState } from "react"
import { Alert, Button, Form } from "react-bootstrap"
import { useNavigate } from "react-router-dom";
import Aside from "../templates/Aside";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msgError, setMsgError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      //Gửi yêu cầu tới API tại URI: /users?email=...&password=...
      const response = await axios.get(`http://localhost:3005/users?email=${email}`);
      const users = response.data;

      const existingUser = users.find(
        (user) => user.password === password
      )

      if (!existingUser) {
        setMsgError("This account does not exist or the password is incorrect!");
        return;
      }

      const exitUser = users[0];
      const displayName = exitUser.fullname || exitUser.name || exitUser.email || "User";
      localStorage.setItem(
        "account",
        JSON.stringify({
          uId: exitUser.id,
          uName: displayName,
          uRole: exitUser.role
        })
      );

      if (exitUser.role === "admin") {
        navigate("/dashboard");
      } else if (existingUser.role === "customer") {
        navigate("/detail")
      }
      else {
        navigate("/home");
      }
    } catch (error) {
      setMsgError("Unable to connect to the server. Please check JSON Server.");
      console.error(error);
    }
  };
  return (
    <>

      <div className="col col-md-9">
        <h3>Login Form</h3>
        {msgError && <Alert variant="danger">{msgError}</Alert>}
        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </Form.Group>

          <Button type="submit" className="mb-3 btn btn-success">
            Login
          </Button>
        </Form>
      </div>

    </>
  )
}

export default Login

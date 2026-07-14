import axios from "axios";
import { useState } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Aside from "../templates/Aside";

const SignUp = () => {

  const sports = ["Football", "Badminton", "Basketball", "Swimming"]

  const [fullname, setFulname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");
  const [msg, setMsg] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [favorites, setFavorites] = useState([]);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setFavorites([...favorites, value]);
    } else {
      setFavorites(favorites.filter((item) => item !== value));
    }
  };

  const isValidData = () => {
    let flag = true;
    if (fullname.trim() === "") {
      setMsg("Fullname is requirede");
      flag = false;
    }
    if (email.trim() === "") {
      setMsg("Email is required");
      flag = false;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setMsg("Email is invalid");
        flag = false;
      }
    }
    if (password.trim() === "") {
      setMsg("Password is required");
      flag = false;
    }
    if (flag === false) {
      return false;
    }
    return true;
  }
  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!isValidData()) {
      return;
    }

    try {
      await axios.post("http://localhost:3005/users", {
        fullname: fullname,
        email: email,
        password: password,
        role: "customer",
        gender: gender,
        dob: dob,
        city: city,
        address: address,
        favorites: favorites,
      });

      setMsg("Registration successful! Redirecting to login...");
      navigate("/login")
    } catch (error) {
      setMsg("Registration failed. Please try again.");
      console.error(error);
    }
  };

  return (
    <>
      <div className="col col-md-9">
        <h3>Register Form</h3>
        {msg && <Alert variant={msg.includes("successful") ? "success" : "danger"}>{msg}</Alert>}
        <Form onSubmit={handleSignUp}>
          <Form.Group className="mb-3">
            <Form.Label>Full Name:</Form.Label>
            <Form.Control value={fullname} onChange={(e) => setFulname(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email:</Form.Label>
            <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password:</Form.Label>
            <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="me-3">Gender:</Form.Label>
            <Form.Check inline type="radio" label="Male" id="male" value="male" checked={gender === "male"} onChange={(e) => setGender(e.target.value)} />
            <Form.Check inline type="radio" label="Female" id="female" value="female" checked={gender === "female"} onChange={(e) => setGender(e.target.value)} />
          </Form.Group>

          <Form.Group className="mb-3 d-flex align-items-center">
            <Form.Label className="me-3">Birthday</Form.Label>
            <Form.Control
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3 d-flex align-items-center">
            <Form.Label className="me-3">City: </Form.Label>
            <Form.Select value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="">Select a city</option>
              <option value="hanoi">Hanoi</option>
              <option value="danang">Da Nang</option>
              <option value="hcm">Ho Chi Minh City</option>
              <option value="cantho">Can Tho</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="me-3">Address: </Form.Label>
            <Form.Control as="textarea" rows={3} value={address} onChange={(e) => setAddress(e.target.value)} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="me-3">Favorite: </Form.Label>
            {sports.map((sport) => (
              <Form.Check inline key={sport} type="checkbox" label={sport} value={sport} checked={favorites.includes(sport)} onChange={handleChange} />
            ))}
          </Form.Group>

          <Form.Group className="mb-3">
            <Button type="submit" className="btn btn-success">Register</Button>
          </Form.Group>
        </Form>
      </div>
    </>);
}

export default SignUp;

import React, { useState } from "react";
import { Form, Button, Card, Alert } from "react-bootstrap";
import "../css/login.css";
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import MyNavbar from "../components/nav";


export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axios.post('http://localhost:8020/login', { email, password });
      if (response.data) {
        if (response.data.data && response.data.data._id) {
          localStorage.setItem('userId', response.data.data._id);
        }
        alert(response.data.message || "Login successful!");
        navigate('/profile');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
      console.error('Login error:', err);
    }
  };

  
    return (
      <div style={{ backgroundColor: "#dfe4ef", minHeight: "100vh" }}>
        <MyNavbar />
        <div className="login-container">
        <Card className="login-card shadow-lg">
          <Card.Body>
            <h3 className="text-center mb-4">Login</h3>
            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Enter email" />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Enter password" />
              </Form.Group>

              <Button variant="primary" type="submit" className="w-100" >
                Login
              </Button>
            </Form>
          </Card.Body>
        </Card>
        </div>
      </div>
    );
  }
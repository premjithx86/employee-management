import React, { useState } from "react";
import { Form, Button, Container, Row, Col, Card, Alert } from "react-bootstrap";
import "../css/registration.css";
import axios from "axios";
import MyNavbar from "../components/nav";
import { useNavigate } from "react-router-dom";

export default function Registration() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', jobrole: '', salary: '', gender: '', age: '', password: '', confirmPassword: '', img: null });
    const navigate = useNavigate();
    const [photo, setPhoto] = useState(null);

    function handleChange(e) {
        const { name, value, files } = e.target;
        if (name === "img") {
            const file = files[0];
            setForm({
                ...form,
                img: file, // binary (Blob)
            });
            setPhoto(URL.createObjectURL(file)); // preview
        } else {
            setForm({
                ...form,
                [name]: value,
            });
        }
    }
    function handleSubmit(e) {
        e.preventDefault();

        if (form.password !== form.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        const formData = new FormData();
        for (const key in form) {
            if (form[key] !== null && form[key] !== '') {
                formData.append(key, form[key]);
            }
        }

        axios.post('http://localhost:8020/save', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        }).then(res => {
            console.log("res", res.data.message);
            alert(res.data.message || "Registration successful!");
            navigate('/login');
        }).catch(err => {
            console.log(err);
            alert(err.response?.data?.message || "An error occurred during registration");
        })
    }

    return (
        <div style={{ backgroundColor: "#0f1624", minHeight: "100vh" }}>
            <MyNavbar />
        <Container className="d-flex justify-content-center align-items-center min-vh-100">
            <Row className="w-100">
                <Col md={{ span: 6, offset: 3 }}>
                    <Card className="shadow p-4 rounded-4">
                        <h3 className="text-center mb-4">Registration Form</h3>

                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3">
                                <Form.Label>Full Name</Form.Label>
                                <Form.Control name="name" onChange={handleChange} type="text" placeholder="Enter your name" />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Email Address</Form.Label>
                                <Form.Control name="email" onChange={handleChange} type="email" placeholder="Enter email" />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Phone Number</Form.Label>
                                <Form.Control name="phone" onChange={handleChange} type="text" placeholder="Enter phone number" />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Jobrole</Form.Label>
                                <Form.Control name="jobrole" onChange={handleChange} type="text" placeholder="Enter jobrole" />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Salary</Form.Label>
                                <Form.Control name="salary" onChange={handleChange} type="text" placeholder="Enter salary" />
                            </Form.Group>

                            <Form.Group as={Col} className="mb-3">
                                <Form.Label>Gender</Form.Label>
                                <Form.Control as="select" name="gender" value={form.gender} onChange={handleChange}>
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </Form.Control>
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Age</Form.Label>
                                <Form.Control name="age" onChange={handleChange} type="text" placeholder="Enter age" />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Password</Form.Label>
                                <Form.Control name="password" onChange={handleChange} type="password" placeholder="Enter password" />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Confirm Password</Form.Label>
                                <Form.Control name="confirmPassword" onChange={handleChange} type="password" placeholder="Confirm password" />
                            </Form.Group>

                            <div style={{ textAlign: "center" }}>
                                <Form.Label>Upload profile photo:  </Form.Label>

                                {/* Image Preview */}
                                {photo && (
                                    <img
                                        src={photo} alt="Profile"
                                        style={{
                                            width: "120px",
                                            height: "120px",
                                            borderRadius: "50%",
                                            objectFit: "cover",
                                            marginBottom: "10px",
                                        }}
                                    />
                                )}

                                {/* File Input */}
                                <input type="file" name="img" accept="image/*" onChange={handleChange} />

                            </div>

                            <Button variant="primary" type="submit" className="w-100 mt-2">
                                Register
                            </Button>

                        </Form>
                    </Card>
                </Col>
            </Row>
        </Container>
        </div>
    );
}

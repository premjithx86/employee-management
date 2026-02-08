import React, { useState, useEffect } from 'react';
import { Form, Button, Card, Container, Row, Col, Alert } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';

export default function AddEmployee() {
    const navigate = useNavigate();
    const [photo, setPhoto] = useState(null);


    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        jobrole: '',
        salary: '',
        gender: 'Male',
        age: '',
        status: 'Active'
    });
    const [data, setData] = useState({});
    const { id } = useParams();

    function handleChange(e) {
        const value = e.target.value
        const name = e.target.name
        setForm({
            ...form, [name]: value
        })
    }
    function handleSubmit(e) {
        e.preventDefault();
        setData({
            "name": form.name, "email": form.email, "phone": form.phone, "jobrole": form.jobrole, "salary": form.salary, "gender": form.gender, "age": form.age
        });
    }

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setPhoto(URL.createObjectURL(file));
        }
    };

    return (
        <Container className="d-flex justify-content-center align-items-start min-vh-100 py-5">
            <Row className="w-100">
                <Col md={{ span: 8, offset: 2 }}>
                    <Card className="shadow p-4 rounded-4">
                        <h3 className="text-center mb-4">{id ? 'Edit Employee' : 'Add Employee'}</h3>


                        <Form onSubmit={handleSubmit}>
                            <Row className="mb-3">
                                <Form.Group as={Col} controlId="name">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control name="name" onChange={handleChange} placeholder="Full name" />
                                </Form.Group>

                                <Form.Group as={Col} controlId="email">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control name="email" type="email" onChange={handleChange} placeholder="Email" />
                                </Form.Group>
                            </Row>

                            <Row className="mb-3">
                                <Form.Group as={Col} controlId="phone">
                                    <Form.Label>Phone</Form.Label>
                                    <Form.Control name="phone" onChange={handleChange} placeholder="Phone number" />
                                </Form.Group>

                                <Form.Group as={Col} controlId="jobRole">
                                    <Form.Label>Job Role</Form.Label>
                                    <Form.Control name="jobrole" onChange={handleChange} placeholder="Job role" />
                                </Form.Group>
                            </Row>

                            <Row className="mb-3">
                                <Form.Group as={Col} controlId="salary">
                                    <Form.Label>Salary</Form.Label>
                                    <Form.Control name="salary" type="number" onChange={handleChange} placeholder="Salary" />
                                </Form.Group>

                                <Form.Group as={Col} controlId="gender">
                                    <Form.Label>Gender</Form.Label>
                                    <Form.Control as="select" name="gender" onChange={handleChange}>
                                        <option>Male</option>
                                        <option>Female</option>
                                        <option>Other</option>
                                    </Form.Control>
                                </Form.Group>

                                <Form.Group as={Col} controlId="age">
                                    <Form.Label>Age</Form.Label>
                                    <Form.Control name="age" type="number" onChange={handleChange} placeholder="Age" />
                                </Form.Group>
                            </Row>
                           

                            <Row className="mb-3">
                                <Form.Group as={Col} controlId="status">
                                    <Form.Label>Status</Form.Label>
                                    <Form.Control as="select" name="status" onChange={handleChange}>
                                        <option>Active</option>
                                        <option>Inactive</option>
                                    </Form.Control>
                                </Form.Group>
                            </Row>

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
                                <input type="file" accept="image/*" onChange={handlePhotoChange} />

                            </div>

                            <div className="d-flex gap-2">
                                <Button variant="primary" type="submit">
                                    {id ? 'Update Employee' : 'Add Employee'}
                                </Button>
                                <Button variant="secondary" onClick={() => navigate('')}>Cancel</Button>
                            </div>
                            <h5>{data.name}</h5>
                            <h5>{data.email}</h5>
                            <h5>{data.phone}</h5>
                            <h5>{data.jobrole}</h5>
                            <h5>{data.salary}</h5>
                            <h5>{data.gender}</h5>
                            <h5>{data.age}</h5>

                        </Form>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}


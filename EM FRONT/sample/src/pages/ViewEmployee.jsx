import React, { useState } from "react";
import {  Button, Container, Table, Alert } from "react-bootstrap";
import { useNavigate } from 'react-router-dom';
import MyNavbar from "../components/nav";

export default function ViewEmployee() {
    const navigate = useNavigate();
    const [employees, setEmployees] = useState([]);
   



    const handleUpdate = (id) => {
        navigate(`/addEmployee/${id}`);
    };

    return (
        <div style={{ backgroundColor: "#0f1624", minHeight: "100vh" }}>
            <MyNavbar />

            <Container className="mt-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 style={{ color: "#e56bff", fontWeight: "bold" }}>Employees</h2>
                    <Button href="/addEmployee" style={{ background: "#6f78ff", border: "none", padding: "10px 20px" }}>
                        + Add Employee
                    </Button>
                </div>

                <div
                    style={{
                        backgroundColor: "#1b2232",
                        padding: "20px",
                        borderRadius: "12px",
                    }}
                >
                    <Table bordered hover variant="dark" responsive>
                        <thead>
                            <tr>
                                <th>NAME</th>
                                <th>EMAIL</th>
                                <th>MOBILE</th>
                                <th>JOB ROLE</th>
                                <th>SALARY</th>
                                <th>GENDER</th>
                                <th>AGE</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>

                        {employees.map(emp => (
                            <tr key={emp._id || emp.id}>
                                <td>{emp.name}</td>
                                <td>{emp.email}</td>
                                <td>{emp.phone}</td>
                                <td>{emp.jobRole}</td>
                                <td>{emp.salary}</td>
                                <td>{emp.gender}</td>
                                <td>{emp.age}</td>

                                <td>
                                    <Button size="sm" variant="warning" className="me-2" onClick={() => handleUpdate(emp._id || emp.id)}>Update</Button>
                                    <Button size="sm" variant="danger" onClick={() => handleDelete(emp._id || emp.id)}>Delete</Button>
                                </td>
                            </tr>
                        ))
                        }


                    </Table>
                </div>
            </Container>
        </div>
    );
}

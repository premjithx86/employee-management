import React, { useState, useEffect } from "react";
import { Card, Alert } from "react-bootstrap";
import axios from "axios";
import MyNavbar from "../components/nav";

export default function EmployeeProfile() {
  const [employee, setEmployee] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEmployeeData = async () => {
      try {
        const userId = localStorage.getItem('userId');
        if (userId) {
          const response = await axios.get(`http://localhost:8020/findid/${userId}`);
          console.log(response);
          
          // setEmployee(response.data.data);
        }
      } catch (err) {
        setError('Failed to fetch employee data.');
        console.error('Fetch employee data error:', err);
      }
    };

    fetchEmployeeData();
  }, []);

  return (
    <div style={{ backgroundColor: "#dfe4ef", minHeight: "100vh" }}>
      <MyNavbar />
      <div className="profile-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', paddingTop: '2rem' }}>
        <Card className="profile-card shadow-lg" style={{ width: '40rem' }}>
          <Card.Header as="h3" className="text-center">Employee Profile</Card.Header>
          <Card.Body>
            {error && <Alert variant="danger">{error}</Alert>}
            {/* {employee ? (
              <div>
                <p><strong>Name:</strong> {employee.name}</p>
                <p><strong>Email:</strong> {employee.email}</p>
                <p><strong>Phone:</strong> {employee.phone}</p>
                <p><strong>Job Role:</strong> {employee.jobrole}</p>
                <p><strong>Salary:</strong> {employee.salary}</p>
                <p><strong>Gender:</strong> {employee.gender}</p>
                <p><strong>Age:</strong> {employee.age}</p>
              </div>
            ) : (
              <p>Loading employee data...</p>
            )} */}
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}

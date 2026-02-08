import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import "../css/main.css";

const Main = () => {
  return (
    <div className="home-wrapper">
      <Container className="text-center hero-section">
        <h1 className="title">Employee Management System</h1>
        <p className="subtitle">
          Manage employees, roles, departments, attendance and performance in one place.
        </p>

        {/* Buttons Section */}
        <div className="auth-buttons mt-4">
          <Button href="/registration" variant="success" size="lg" className="mx-2">
            Register
          </Button>

          <Button href="/login" variant="dark" size="lg" className="mx-2">
            Login
          </Button>

          <Button href="/home" variant="success" size="lg" className="mx-2">
            Home
          </Button>
        </div>
      </Container>

      {/* Features Section */}
      <Container className="features mt-5">
        <Row className="g-4">
          <Col md={4}>
            <Card className="feature-card">
              <Card.Body>
                <Card.Title>👨‍💼 Employee Records</Card.Title>
                <Card.Text>
                  Add, update and manage employee details effectively.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="feature-card">
              <Card.Body>
                <Card.Title>📊 Attendance Tracking</Card.Title>
                <Card.Text>
                  View employee attendance, leaves and working hours.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="feature-card">
              <Card.Body>
                <Card.Title>📁 Department & Roles</Card.Title>
                <Card.Text>
                  Manage departments and assign roles seamlessly.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Main;


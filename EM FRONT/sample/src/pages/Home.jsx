import React from "react";
import { Button, Container } from "react-bootstrap";
import MyNavbar from "../components/nav";

import "../css/Home.css";

export default function Home() {
 

  return (
    <div className="home-bg">
     <MyNavbar/>
      
      <Container className="text-center home-section">
        <h1 className="home-title">Welcome to EMS</h1>
        <p className="home-subtitle">
          Manage your employees efficiently and effectively.
        </p>

        <div className="button-group">
          <Button href="/viewEmployee" className="btn-view">View Employees</Button>
          <Button href="/addEmployee" variant="secondary" className="btn-add">
            Add Employee
          </Button>
        </div>
      </Container>
    </div>
  );
}

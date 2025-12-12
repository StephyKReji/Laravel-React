import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import "./navbar.less";

function NavigationBar() {
  return (
    <Navbar expand="lg" className="navbar"> 
      <Container>
        <Navbar.Brand href="#" className="navbar-title">
          E-Commerce
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto navbar-links">
            <Nav.Link href="#add">Add Product</Nav.Link>
            <Nav.Link href="#list">Product List</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;

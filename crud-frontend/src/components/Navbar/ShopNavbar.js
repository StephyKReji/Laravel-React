import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import axios from "../../api/axios"; 
import "./navbar.less";

function ShopNavbar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.get("/logout");
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <Navbar expand="lg" className="navbar">
      <Container>
        <Navbar.Brand as={Link} to="/shop">Shop</Navbar.Brand>
        <Navbar.Toggle aria-controls="shop-navbar" />
        
        <Navbar.Collapse id="shop-navbar">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/shop">Home</Nav.Link>
            <Nav.Link as={Link} to="/cart">Cart</Nav.Link>
            <Nav.Link as={Link} to="/">Admin</Nav.Link>
          </Nav>

          
          <Nav className="ms-auto">
            <Button 
              variant="outline-light" 
              onClick={handleLogout}
            >
              Logout
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default ShopNavbar;

import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import AdminNavbar from "./components/Navbar/AdminNavbar";
import ShopNavbar from "./components/Navbar/ShopNavbar";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import ProductGrid from "./components/ProductGrid";
import CartPage from "./components/CartPage";
import { CartProvider } from "./context/CartContext";
import Footer from "./components/Footer";
import Login from "./components/Login";
import "bootstrap/dist/css/bootstrap.min.css";

function NavbarSelector() {
  const location = useLocation();

  if (location.pathname === "/login") {
    return null;
  }

  return location.pathname.startsWith("/shop") ? <ShopNavbar /> : <AdminNavbar />;
}

function App() {
  return (
    <Router>
      <CartProvider>
        <NavbarSelector />
        <div className="container mt-4">
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route
              path="/"
              element={
                <>
                  <h1 className="text-center mb-4">Admin Panel</h1>
                  <ProductForm />
                  <hr />
                  <ProductList />
                </>
              }
            />

            <Route
              path="/shop"
              element={
                <>
                  <ProductGrid />
                </>
              }
            />

            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </div>
      </CartProvider>

      <Footer />
    </Router>
  );
}

export default App;

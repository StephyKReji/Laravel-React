import React from "react";

function Footer() {
  return (
    <footer
      className="bg-dark text-light text-center py-3 mt-5"
      style={{
        position: "relative",
        bottom: 0,
        width: "100%",
        fontSize: "14px",
      }}
    >
      <div className="container">
        <p className="mb-1">
          &copy; {new Date().getFullYear()} E-Commerce Platform. All rights reserved.
        </p>
        <p className="mb-0">
          <a
            href="/shop"
            className="text-light text-decoration-none mx-2"
          >
            Shop
          </a>
          |
          <a
            href="/"
            className="text-light text-decoration-none mx-2"
          >
            Admin
          </a>
          |
          <a
            href="/cart"
            className="text-light text-decoration-none mx-2"
          >
            Cart
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;

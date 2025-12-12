import React, { useEffect, useState } from "react";
import api from "../api/api";
import "./ProductGrid.less";
import { useCart } from "../context/CartContext"; 
import { Carousel } from "react-bootstrap";

function ProductGrid() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  const fetchProducts = async () => {
    try {
      const response = await api.get("/list/products");
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product); 
    alert(`${product.name} added to cart!`);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="product-grid-container">
      <Carousel className="mb-4">
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
            alt="First slide"
            style={{ height: "400px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h3>Welcome to Our Shop</h3>
            <p>Find the best products at unbeatable prices!</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
            alt="Second slide"
            style={{ height: "400px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h3>Exclusive Offers</h3>
            <p>Shop the latest trends and deals.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://plus.unsplash.com/premium_photo-1683141052679-942eb9e77760?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2hvcHBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=400"
            alt="Third slide"
            style={{ height: "400px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h3>Fast Delivery</h3>
            <p>We deliver your orders quickly and safely.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
      <h2> Products</h2>
      <div className="product-grid">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            <div className="image-container">
              {p.image_url ? (
                <img src={p.image_url} alt={p.name} />
              ) : (
                <div className="no-image">No Image</div>
              )}
            </div>
            <div className="product-info">
              <h3>{p.name}</h3>
              <p className="price">₹{p.price}</p>
              <button onClick={() => handleAddToCart(p)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductGrid;

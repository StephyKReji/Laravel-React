import React from "react";
import { useCart } from "../context/CartContext";

function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const cartTotal = cart.reduce((total, item) => {
    const price = parseFloat(item.price) || 0;
    const quantity = parseInt(item.quantity) || 0;
    return total + price * quantity;
  }, 0);

  return (
    <div className="container mt-4 mb-5">
      <h2 className="mb-4 text-center">🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-center text-muted">No items in your cart yet.</p>
      ) : (
        <div className="table-responsive shadow-sm rounded">
          <table className="table table-bordered align-middle text-center">
            <thead className="table-light">
              <tr>
                <th>Image</th>
                <th>Product</th>
                <th>Price (₹)</th>
                <th>Quantity</th>
                <th>Total (₹)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => {
                const price = parseFloat(item.price) || 0;
                const quantity = parseInt(item.quantity) || 0;
                const total = price * quantity;

                return (
                  <tr key={item.id}>
                    <td>
                      <img
                        src={item.image_url}
                        alt={item.name}
                        width="80"
                        height="80"
                        style={{
                          objectFit: "cover",
                          borderRadius: "8px",
                          border: "1px solid #ddd",
                        }}
                      />
                    </td>
                    <td className="fw-semibold">{item.name}</td>
                    <td>₹{price.toFixed(2)}</td>
                    <td>
                      <div className="d-flex justify-content-center align-items-center">
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() =>
                            updateQuantity(item.id, quantity - 1)
                          }
                          disabled={quantity <= 1}
                        >
                          −
                        </button>
                        <span className="mx-3">{quantity}</span>
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() =>
                            updateQuantity(item.id, quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>₹{total.toFixed(2)}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>

            <tfoot>
              <tr className="table-light">
                <td colSpan="4" className="text-end fw-bold">
                  Grand Total:
                </td>
                <td colSpan="2" className="fw-bold text-success fs-5">
                  ₹{cartTotal.toFixed(2)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  );
}

export default CartPage;

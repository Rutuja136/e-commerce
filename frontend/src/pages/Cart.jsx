// frontend/src/pages/Cart.jsx
import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  // ===== Styles =====
 const styles = {
  container: {
    padding: "50px",
    fontFamily: "'Poppins', sans-serif",
    minHeight: "100vh",
    background: "linear-gradient(145deg, #e0fdfd, #b0f0f8)", // हलका, premium aqua-blue gradient
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  title: {
    fontSize: "36px",
    fontWeight: "700",
    color: "#006064",
    marginBottom: "40px",
    textShadow: "1px 1px 3px rgba(0,0,0,0.15)",
  },
  card: {
    width: "100%",
    maxWidth: "500px",
    background: "linear-gradient(145deg, #b2ebf2, #80deea)", // medium teal for card
    borderRadius: "25px",
    padding: "25px",
    marginBottom: "20px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    transition: "transform 0.3s, box-shadow 0.3s",
  },
  productName: {
    fontSize: "22px",
    fontWeight: "600",
    color: "#004d40",
    marginBottom: "10px",
    textAlign: "center",
  },
  price: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#00796b",
    marginBottom: "15px",
  },
  quantityContainer: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "15px",
  },
  qtyButton: {
    padding: "6px 12px",
    fontWeight: "bold",
    background: "#004d40",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  removeButton: {
    padding: "10px 18px",
    background: "#d32f2f",
    color: "white",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "600",
  },
  total: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#004d40",
    marginTop: "25px",
  },
  checkoutButton: {
    marginTop: "25px",
    padding: "14px 28px",
    background: "#00796b",
    color: "white",
    border: "none",
    borderRadius: "15px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "16px",
    transition: "background 0.3s, transform 0.3s",
  },
};

  // ===== Fetch Cart =====
  const fetchCart = useCallback(() => {
    if (!user || !user.id) return;
    axios
      .get(`http://localhost:5000/api/cart/${user.id}`)
      .then((res) => setCart(res.data))
      .catch((err) => console.log(err.response?.data || err));
  }, [user]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const handleRemove = (id) => {
    axios
      .delete(`http://localhost:5000/api/cart/remove/${id}`)
      .then(() => setCart(cart.filter((item) => item.id !== id)))
      .catch((err) => console.error("Remove Cart Error:", err));
  };

  const handleQuantity = (item, delta) => {
    const newQty = item.quantity + delta;
    if (newQty < 1) return;
    axios
      .put(`http://localhost:5000/api/cart/update/${item.id}`, { quantity: newQty })
      .then(() => fetchCart())
      .catch((err) => console.error("Update Quantity Error:", err));
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (!user) {
    return (
      <div style={{ padding: "40px" }}>
        <h2>Please login to view your cart</h2>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              style={styles.card}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >
              <h4 style={styles.productName}>{item.name}</h4>
              <p style={styles.price}>₹{item.price}</p>

              <div style={styles.quantityContainer}>
                <button style={styles.qtyButton} onClick={() => handleQuantity(item, -1)}>-</button>
                <span>{item.quantity}</span>
                <button style={styles.qtyButton} onClick={() => handleQuantity(item, 1)}>+</button>
              </div>

              <button style={styles.removeButton} onClick={() => handleRemove(item.id)}>Remove</button>
            </div>
          ))}

          <h3 style={styles.total}>Total: ₹{total}</h3>

          <button
            style={styles.checkoutButton}
            onMouseEnter={e => {e.currentTarget.style.background="#004d40"; e.currentTarget.style.transform="scale(1.05)"}}
            onMouseLeave={e => {e.currentTarget.style.background="#00796b"; e.currentTarget.style.transform="scale(1)"}}
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
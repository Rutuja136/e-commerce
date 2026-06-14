// frontend/src/pages/Checkout.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [cart, setCart] = useState([]);
  const [delivery, setDelivery] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    pincode: ""
  });

  // Fetch cart for logged-in user
  useEffect(() => {
    if (!user) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    axios
      .get(`http://localhost:5000/api/cart/${user.id}`)
      .then((res) => setCart(res.data))
      .catch((err) => console.log("Cart fetch error:", err));
  }, [user, navigate]);

  // Total amount
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e) => {
    setDelivery({
      ...delivery,
      [e.target.name]: e.target.value
    });
  };

  const handleCheckout = async () => {
    if (!delivery.fullName || !delivery.phone || !delivery.address || !delivery.city || !delivery.pincode) {
      alert("Please fill all delivery details");
      return;
    }
    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    const delivery_address =`${delivery.fullName}, ${delivery.phone}, ${delivery.address}, ${delivery.city}, ${delivery.pincode}`;
    const cart_items = cart.map(item => ({
      product_id: Number(item.product_id),
      quantity: Number(item.quantity),
      price: Number(item.price)
    }));

    try {
      const response = await axios.post("http://localhost:5000/api/order/place", {
  user_id: Number(user.id),
  delivery_address,
  total_amount: total,
  cart_items
});
      alert(response.data.message);
      navigate("/products");
    } catch (error) {
      console.log("Place order error:", error.response?.data || error);
      alert("Server error while placing order");
    }
  };

  if (!user) {
    return (
      <div style={styles.container}>
        <h2 style={styles.title}>Please login to checkout</h2>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Checkout</h2>

      <div style={styles.card}>
        <h3 style={styles.subTitle}>Delivery Details</h3>

        <input
          style={styles.input}
          name="fullName"
          placeholder="Full Name"
          value={delivery.fullName}
          onChange={handleChange}
        />

        <input
          style={styles.input}
          name="phone"
          placeholder="Phone"
          value={delivery.phone}
          onChange={handleChange}
        />

        <textarea
          style={styles.textarea}
          name="address"
          placeholder="Address"
          value={delivery.address}
          onChange={handleChange}
        />

        <input
          style={styles.input}
          name="city"
          placeholder="City"
          value={delivery.city}
          onChange={handleChange}
        />

        <input
          style={styles.input}
          name="pincode"
          placeholder="Pincode"
          value={delivery.pincode}
          onChange={handleChange}
        />

        <h3 style={styles.total}>Total Amount: ₹{total}</h3>

        <button
          onClick={handleCheckout}
          style={styles.checkoutButton}
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Checkout;

// ====== CSS-in-JS styles ======
const styles = {
  container: {
    padding: "50px",
    minHeight: "100vh",
    fontFamily: "'Poppins', sans-serif",
    background: "linear-gradient(145deg, #ffd6e0, #ff99c8)", // pink gradient page
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  title: {
    fontSize: "36px",
    fontWeight: "700",
    color: "#6a1b4d",
    marginBottom: "30px",
    textShadow: "1px 1px 3px rgba(0,0,0,0.15)",
  },
  card: {
    background: "#ffb6c1", // soft pastel pink card
    borderRadius: "25px",
    padding: "30px",
    maxWidth: "600px",
    width: "100%",
    boxShadow: "0 15px 35px rgba(0,0,0,0.25)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  subTitle: {
    fontSize: "24px",
    fontWeight: "600",
    color: "#4a2c42",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "12px",
    border: "1px solid #d18ca7",
    fontSize: "16px",
    outline: "none",
  },
  textarea: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "12px",
    border: "1px solid #d18ca7",
    fontSize: "16px",
    resize: "vertical",
    minHeight: "80px",
    outline: "none",
  },
  total: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#4a2c42",
    margin: "20px 0",
  },
  checkoutButton: {
    padding: "12px 25px",
    background: "#6a1b4d",
    color: "white",
    border: "none",
    borderRadius: "15px",
    fontWeight: "700",
    fontSize: "16px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
};
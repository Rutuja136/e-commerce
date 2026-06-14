// frontend/src/pages/DeleteProduct.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

const DeleteProduct = () => {
  const [products, setProducts] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleDelete = () => {
    if (!selectedId) return alert("Please select a product ID");

    axios.delete(`http://localhost:5000/api/products/${selectedId}`)
      .then(res => {
        setMessage(res.data.message);
        setSelectedId("");
        setProducts(products.filter(p => p.id !== parseInt(selectedId)));
      })
      .catch(err => console.error(err));
  };

  const styles = {
    container: {
      minHeight: "100vh",
      padding: "60px",
      fontFamily: "'Poppins', sans-serif",
      background: "linear-gradient(135deg, #cfd8dc, #b0bec5)", // medium grey-blue gradient
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    },
    card: {
      background: "#eceff1", // medium light grey
      padding: "40px",
      borderRadius: "20px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      width: "400px",
      maxWidth: "90%",
    },
    title: {
      fontSize: "32px",
      fontWeight: "700",
      color: "#37474f", // medium dark text
      marginBottom: "30px",
      textAlign: "center",
    },
    select: {
      padding: "14px",
      borderRadius: "12px",
      border: "1px solid #90a4ae",
      marginBottom: "25px",
      fontSize: "16px",
      width: "100%",
      background: "#eceff1",
      color: "#37474f",
      transition: "all 0.3s",
    },
    button: {
      padding: "14px 30px",
      background: "#546e7a", // medium blue-grey
      color: "white",
      border: "none",
      borderRadius: "12px",
      cursor: "pointer",
      fontWeight: "600",
      fontSize: "16px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
      transition: "all 0.3s",
    },
    buttonHover: {
      background: "#455a64",
      transform: "scale(1.05)",
      boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    },
    message: {
      color: "#2e7d32", // green for success
      fontWeight: "600",
      marginTop: "20px",
      fontSize: "18px",
      textAlign: "center",
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Delete Product</h2>

        <select
          style={styles.select}
          value={selectedId}
          onChange={e => setSelectedId(e.target.value)}
        >
          <option value="">Select Product ID</option>
          {products.map(p => (
            <option key={p.id} value={p.id}>{p.id} - {p.name}</option>
          ))}
        </select>

        <button
          style={styles.button}
          onMouseEnter={e => Object.assign(e.target.style, styles.buttonHover)}
          onMouseLeave={e => Object.assign(e.target.style, styles.button)}
          onClick={handleDelete}
        >
          Delete Product
        </button>

        {message && <p style={styles.message}>{message}</p>}
      </div>
    </div>
  );
};

export default DeleteProduct;
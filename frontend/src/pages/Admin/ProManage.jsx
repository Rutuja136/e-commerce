import React from "react";
import { useNavigate } from "react-router-dom";

const Admin = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Product Management 👑</h1>

        <div style={styles.buttonContainer}>
          <button
            style={styles.button}
            onClick={() => navigate("/admin/add")}
          >
            ➕ Add Product
          </button>

          <button
            style={styles.button}
            onClick={() => navigate("/admin/delete")}
          >
            🗑 Delete Product
          </button>

          <button
            style={styles.button}
            onClick={() => navigate("/admin/view")}
          >
            📦 View Products
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #3a1c71, #d76d77, #ffaf7b)",
    fontFamily: "Poppins, sans-serif"
  },

  container: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(15px)",
    padding: "50px",
    borderRadius: "20px",
    textAlign: "center",
    color: "white",
    boxShadow: "0 15px 40px rgba(0,0,0,0.3)"
  },

  heading: {
    marginBottom: "40px"
  },

  buttonContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },

  button: {
    padding: "15px 30px",
    borderRadius: "30px",
    border: "none",
    background: "linear-gradient(135deg, #ff512f, #dd2476)",
    color: "white",
    fontWeight: "bold",
    fontSize: "16px",
    cursor: "pointer",
    transition: "0.3s"
  }
};

export default Admin;
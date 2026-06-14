// frontend/src/pages/Product.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Product = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleAddToCart = (product) => {
    if (!user || !user.id) return alert("Please login first");

    axios
      .post("http://localhost:5000/api/cart/add", {
        user_id: user.id,
        product_id: product.id,
        quantity: 1,
      })
      .then((res) => {
        console.log(res.data);
        navigate("/cart"); // go to cart page after adding
      })
      .catch((err) => console.log(err.response?.data || err));
  };

  const styles = {
  container: {
    padding: "50px",
    fontFamily: "'Poppins', sans-serif",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #fceabb, #f8b500)", // page background
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  title: {
    textAlign: "center",
    fontSize: "36px",
    fontWeight: "700",
    color: "#2c3e50",
    marginBottom: "40px",
    textShadow: "1px 1px 3px rgba(0,0,0,0.15)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "30px",
    justifyItems: "center",
    width: "100%",
    maxWidth: "1200px",
  },
  card: {
    width: "100%",
    background: "#fff5f0", // card background
    borderRadius: "20px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
    overflow: "hidden",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px",
  },
  imgWrapper: {
    width: "100%",
    height: "180px",
    borderRadius: "15px",
    marginBottom: "15px",
    backgroundColor: "#d0e7f9", // subtle color behind image
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "10px",
  },
  img: {
    maxWidth: "100%",
    maxHeight: "100%",
    objectFit: "cover",
    borderRadius: "12px",
  },
  name: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "8px",
    color: "#34495e",
    textAlign: "center",
  },
  price: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#e74c3c",
    marginBottom: "15px",
  },
  button: {
    padding: "10px 25px",
    background: "#2980b9",
    color: "white",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "background 0.3s, transform 0.3s",
  },
  buttonHover: {
    background: "#1c5980",
    transform: "scale(1.05)",
  },
  cardHover: {
    transform: "scale(1.05)",
    boxShadow: "0 18px 35px rgba(0,0,0,0.2)",
  },
};
return (
    <div style={styles.container}>
      <h2 style={styles.title}>All Products</h2>
      <div style={styles.grid}>
        {products.map((product) => (
          <div
            key={product.id}
            style={styles.card}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
          >
            <div style={styles.imgWrapper}>
              <img
                src={`http://localhost:5000/uploads/${product.image}`}
                alt={product.name}
                style={styles.img}
              />
            </div>
            <div style={styles.name}>{product.name}</div>
            <div style={styles.price}>₹{product.price}</div>
            <button
              style={styles.button}
              onMouseEnter={(e) => e.currentTarget.style.background = "#ff6a00"}
              onMouseLeave={(e) => e.currentTarget.style.background = "#1e3c72"}
              onClick={() => handleAddToCart(product)}
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;
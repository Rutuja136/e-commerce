import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const styles = {
    container: {
      fontFamily: "Arial, sans-serif",
      background: "linear-gradient(135deg, #c3e0ff, #f0f8ff)", // हलका, आकर्षक background
      minHeight: "100vh",
    },
    hero: {
      background: "linear-gradient(to right, #1e3c72, #2a5298)",
      color: "white",
      padding: "100px 20px",
      textAlign: "center",
    },
    heroTitle: { fontSize: "45px", marginBottom: "15px" },
    heroText: { fontSize: "18px", marginBottom: "25px" },
    heroBtn: {
      padding: "12px 30px",
      fontSize: "16px",
      border: "none",
      background: "#ffffff",
      color: "#1e3c72",
      cursor: "pointer",
      borderRadius: "5px",
      fontWeight: "bold",
      transition: "0.3s",
    },
    categorySection: {
      display: "flex",
      justifyContent: "center",
      gap: "20px",
      padding: "60px 20px",
      flexWrap: "wrap",
    },
    categoryCard: {
      background: "#f0f8ff",
      width: "250px",
      borderRadius: "15px",
      overflow: "hidden",
      cursor: "pointer",
      boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
      transition: "transform 0.3s, box-shadow 0.3s",
      textAlign: "center",
    },
    categoryImg: {
      width: "100%",
      height: "180px",
      objectFit: "cover",
      transition: "transform 0.3s",
    },
    categoryText: { padding: "15px" },
    highlightSection: { padding: "60px 20px", textAlign: "center" },
    highlightTitle: { fontSize: "28px", marginBottom: "20px" },
    productGrid: { display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" },
    productCard: {
      background: "#ffffff",
      width: "200px",
      borderRadius: "10px",
      overflow: "hidden",
      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      transition: "transform 0.3s, box-shadow 0.3s",
      textAlign: "center",
      cursor: "pointer",
    },
    productImg: { width: "100%", height: "150px", objectFit: "cover" },
    footer: { background: "#1e3c72", color: "white", textAlign: "center", padding: "20px", marginTop: "40px" },
  };

  return (
    <div style={styles.container}>
      {/* HERO */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Welcome to MyShop</h1>
        <p style={styles.heroText}>Discover amazing deals on electronics, fashion & more!</p>
        <Link to="/products">
          <button style={styles.heroBtn}>Shop Now</button>
        </Link>
      </section>

      {/* CATEGORIES */}
      <section style={styles.categorySection}>
        <div style={styles.categoryCard}>
          <img src="/electronics.jpg" alt="Electronics" style={styles.categoryImg} />
          <div style={styles.categoryText}>
            <h3>Electronics</h3>
            <p>Mobiles, Laptops & more</p>
          </div>
        </div>

        <div style={styles.categoryCard}>
          <img src="/fashion.jpg" alt="Fashion" style={styles.categoryImg} />
          <div style={styles.categoryText}>
            <h3>Fashion</h3>
            <p>Clothes, Shoes & Accessories</p>
          </div>
        </div>

        <div style={styles.categoryCard}>
          <img src="/home.jpg" alt="Home" style={styles.categoryImg} />
          <div style={styles.categoryText}>
            <h3>Home</h3>
            <p>Furniture & Decor</p>
          </div>
        </div>

        <div style={styles.categoryCard}>
          <img src="/beauty.jpg" alt="Beauty" style={styles.categoryImg} />
          <div style={styles.categoryText}>
            <h3>Beauty</h3>
            <p>Skincare & Cosmetics</p>
          </div>
        </div>
      </section>

      {/* TRENDING PRODUCTS */}
      <section style={styles.highlightSection}>
        <h2 style={styles.highlightTitle}>Trending Products</h2>
        <div style={styles.productGrid}>
          <div style={styles.productCard}>
            <img src="/headphones.jpg" alt="Wireless Headphones" style={styles.productImg} />
            <h4>Wireless Headphones</h4>
            <p>₹1999</p>
          </div>
          <div style={styles.productCard}>
            <img src="/smartwatch.jpg" alt="Smart Watch" style={styles.productImg} />
            <h4>Smart Watch</h4>
            <p>₹2999</p>
          </div>
          <div style={styles.productCard}>
            <img src="/shoes.jpg" alt="Running Shoes" style={styles.productImg} />
            <h4>Running Shoes</h4>
            <p>₹1499</p>
          </div>
          <div style={styles.productCard}>
            <img src="/skincare.jpg" alt="Skin Care Kit" style={styles.productImg} />
            <h4>Skin Care Kit</h4>
            <p>₹999</p>
          </div>
        </div>
      </section>

      <footer style={styles.footer}>© 2026 MyShop | All Rights Reserved</footer>
    </div>
  );
};

export default Home;
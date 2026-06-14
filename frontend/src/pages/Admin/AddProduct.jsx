// frontend/src/pages/Admin/AddProduct.jsx
import React, { useState } from "react";
import axios from "axios";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
  });

  const [image, setImage] = useState(null);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) {
      alert("Please select an image!");
      return;
    }

    const formData = new FormData();
    formData.append("name", product.name);
    formData.append("description", product.description);
    formData.append("price", product.price);
    formData.append("quantity", product.quantity);
    formData.append("image", image);

    try {
      const res = await axios.post("http://localhost:5000/api/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.data.message) {
        setSuccess(true);
        setError("");
        setProduct({ name: "", description: "", price: "", quantity: "" });
        setImage(null);
      }
    } catch  {
      setError("Error adding product");
      setSuccess(false);
    }
  };

  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #f093fb, #f5576c)",
      fontFamily: "Poppins, sans-serif",
    },
    form: {
      background: "white",
      padding: "30px",
      borderRadius: "15px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
      width: "400px",
      display: "flex",
      flexDirection: "column",
      gap: "15px",
    },
    input: {
      padding: "10px",
      fontSize: "16px",
      borderRadius: "8px",
      border: "1px solid #ccc",
    },
    button: {
      padding: "12px",
      fontSize: "16px",
      background: "#ff6a00",
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "bold",
    },
    success: { color: "green", textAlign: "center", fontWeight: "bold" },
    error: { color: "red", textAlign: "center", fontWeight: "bold" },
    title: { textAlign: "center", fontSize: "24px", fontWeight: "bold", marginBottom: "10px" },
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h2 style={styles.title}>Add Product</h2>
        {success && <div style={styles.success}>Product Added Successfully ✅</div>}
        {error && <div style={styles.error}>{error}</div>}

        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Product Description"
          value={product.description}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={product.quantity}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          type="file"
          onChange={handleImageChange}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.button}>Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;
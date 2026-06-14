import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        credentials
      );

      if (res.data.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        alert("Login Successful ✅");
        navigate(res.data.user.role === "admin" ? "/products" : "/products");
      } else {
        setError("Invalid login response from server");
      }
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", fontFamily: "Poppins, sans-serif", background: "linear-gradient(135deg, #a1c4fd, #c2e9fb)" }}>
      <form onSubmit={handleSubmit} style={{ background: "#ffffff", padding: "40px", borderRadius: "20px", boxShadow: "0 20px 50px rgba(0,0,0,0.15)", width: "400px", display: "flex", flexDirection: "column", gap: "18px" }}>
        <h2 style={{ textAlign: "center", fontSize: "28px", fontWeight: "700", color: "#34495e" }}>Login</h2>
        {error && <div style={{ color: "#e74c3c", textAlign: "center", fontWeight: "600" }}>{error}</div>}

        <input type="email" name="email" placeholder="Email" value={credentials.email} onChange={handleChange} required style={{ padding: "12px", fontSize: "16px", borderRadius: "10px", border: "1px solid #ccc", outline: "none" }} />
        <input type="password" name="password" placeholder="Password" value={credentials.password} onChange={handleChange} required style={{ padding: "12px", fontSize: "16px", borderRadius: "10px", border: "1px solid #ccc", outline: "none" }} />

        <button type="submit" style={{ padding: "14px", fontSize: "16px", background: "#5dade2", color: "white", border: "none", borderRadius: "12px", cursor: "pointer", fontWeight: "700" }}
          onMouseEnter={e => e.target.style.background = "#3498db"}
          onMouseLeave={e => e.target.style.background = "#5dade2"}>
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
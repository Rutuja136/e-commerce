import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [user, setUser] = useState({ name: "", email: "", password: "", role: "user" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", user);
      if (res.data.message) {
        alert("Registration Successful ✅");
        navigate("/login");
      }
    } catch (err) {
      console.error(err);
      setError("Error registering user");
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "linear-gradient(135deg, #ffafbd, #ffc3a0)", fontFamily: "Poppins, sans-serif" }}>
      <form onSubmit={handleSubmit} style={{ background: "white", padding: "30px", borderRadius: "15px", boxShadow: "0 10px 25px rgba(0,0,0,0.2)", width: "350px", display: "flex", flexDirection: "column", gap: "15px" }}>
        <h2 style={{ textAlign: "center", fontSize: "24px", fontWeight: "bold" }}>Register</h2>
        {error && <div style={{ color: "red", textAlign: "center", fontWeight: "bold" }}>{error}</div>}

        <input type="text" name="name" placeholder="Name" value={user.name} onChange={handleChange} required style={{ padding: "10px", fontSize: "16px", borderRadius: "8px", border: "1px solid #ccc" }} />
        <input type="email" name="email" placeholder="Email" value={user.email} onChange={handleChange} required style={{ padding: "10px", fontSize: "16px", borderRadius: "8px", border: "1px solid #ccc" }} />
        <input type="password" name="password" placeholder="Password" value={user.password} onChange={handleChange} required style={{ padding: "10px", fontSize: "16px", borderRadius: "8px", border: "1px solid #ccc" }} />

        <select name="role" value={user.role} onChange={handleChange} style={{ padding: "10px", fontSize: "16px", borderRadius: "8px", border: "1px solid #ccc" }}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit" style={{ padding: "12px", fontSize: "16px", background: "#ff6a00", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}>Register</button>
      </form>
    </div>
  );
};

export default Register;
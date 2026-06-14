import React, { useState } from "react";
import axios from "axios";

function Feedback() {

  const [email, setEmail] = useState("");
  const [rating, setRating] = useState("");
  const [message, setMessage] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    if (!rating || !message) {
      setMsg("Please select rating and write feedback ❌");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/feedback", {
        email,
        rating,
        message
      });

      setMsg("Feedback Saved Successfully ✅");

      setEmail("");
      setRating("");
      setMessage("");

    } catch (error) {
      console.error(error);
      setMsg("Something went wrong ❌");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#81c784",   // Darker Green Background
      paddingTop: "60px"
    }}>

      <div style={{
        width: "400px",
        margin: "auto",
        padding: "25px",
        boxShadow: "0 0 15px rgba(0,0,0,0.3)",
        borderRadius: "12px",
        background: "white"
      }}>
        <h2 style={{
          textAlign: "center",
          color: "#1b5e20"
        }}>
          Feedback
        </h2>

        <form onSubmit={submit}>

          <input
            type="email"
            placeholder="Email (optional)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%", padding: "10px", marginTop: "10px" }}
          />

          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            style={{ width: "100%", padding: "10px", marginTop: "10px" }}
          >
            <option value="">Select Rating</option>
            <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
            <option value="4">⭐⭐⭐⭐ Good</option>
            <option value="3">⭐⭐⭐ Average</option>
            <option value="2">⭐⭐ Poor</option>
            <option value="1">⭐ Bad</option>
          </select>

          <textarea
            placeholder="Write your feedback..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "10px",
              height: "100px"
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "15px",
              background: "#2e7d32",
              color: "white",
              border: "none",
              borderRadius: "5px"
            }}
          >
            Submit Feedback
          </button>

        </form>

        <p style={{ textAlign: "center", marginTop: "10px" }}>
          {msg}
        </p>
      </div>

    </div>
  );
}

export default Feedback;
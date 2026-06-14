const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all users
router.get("/", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) return res.status(500).json({ message: "Server Error" });
    res.json(result);
  });
});

// REGISTER
router.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

  db.query(sql, [name, email, password], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Error registering" });
    }
    res.json({ message: "User registered successfully" });
  });
});

// LOGIN
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ? AND password = ?",
    [email, password],
    (err, results) => {
      if (err) return res.status(500).json({ message: "Server Error" });

      if (results.length > 0) {
        res.json({
          message: "Login successful",
          user: results[0]
        });
      } else {
        res.status(401).json({ message: "Invalid credentials" });
      }
    }
  );
});

module.exports = router;
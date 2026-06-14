const express = require("express");
const router = express.Router();
const db = require("../db");          // तुमच्या MySQL db connection file
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// GET all users (Admin) ✅
router.get("/", (req, res) => {
  db.query("SELECT id, name, email, role, password FROM users", (err, result) => {
    if (err) return res.status(500).json({ message: "Server Error" });
    res.json(result);
  });
});

// REGISTER ✅
router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  // required fields check
  if (!name || !email || !password)
    return res.status(400).json({ message: "All fields required" });

  try {
    // Password hash
    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)",
      [name, email, hashedPassword, role || "user"],
      (err) => {
        if (err) return res.status(500).json({ message: "Insert Error" });
        res.json({ message: "User Registered Successfully ✅" });
      }
    );
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

// LOGIN ✅
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
    if (err) return res.status(500).json({ message: "DB Error" });
    if (result.length === 0) return res.status(400).json({ message: "Invalid Email or Password" });

    const user = result[0];

    // Compare hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid Email or Password" });

    // JWT Token
    const token = jwt.sign({ id: user.id, role: user.role }, "secretkey", { expiresIn: "1d" });

    res.json({ 
      token, 
      user: { id: user.id, name: user.name, email: user.email, role: user.role } 
    });
  });
});

module.exports = router;
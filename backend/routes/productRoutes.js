const express = require("express");
const router = express.Router();
const db = require("../db");
const multer = require("multer");
const path = require("path");

// multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => { cb(null, "uploads/"); },
  filename: (req, file, cb) => { cb(null, Date.now() + path.extname(file.originalname)); }
});
const upload = multer({ storage });

// GET all products
router.get("/", (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) return res.status(500).json({ message: err.sqlMessage });
    res.json(result);
  });
});

// ADD PRODUCT
router.post("/", upload.single("image"), (req, res) => {
  const { name, description, price, quantity } = req.body;
  const image = req.file ? req.file.filename : null;
  if (!image) return res.status(400).json({ message: "Image required" });

  db.query(
    "INSERT INTO products (name, description, price, quantity, image) VALUES (?, ?, ?, ?, ?)",
    [name, description, price, quantity, image],
    (err) => {
      if (err) return res.status(500).json({ message: err.sqlMessage });
      res.json({ message: "Product Added Successfully ✅" });
    }
  );
});
router.delete("/:id", (req, res) => {
  console.log("DELETE ID:", req.params.id); // 👈 ADD

  const id = req.params.id;

  db.query("DELETE FROM products WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).json({ message: err.sqlMessage });

    console.log("RESULT:", result); // 👈 ADD

    res.json({ message: "Product Deleted Successfully ❌" });
  });
});
module.exports = router;
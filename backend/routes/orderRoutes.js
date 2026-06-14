const express = require("express");
const router = express.Router();
const db = require("../db");
const multer = require("multer");
const path = require("path");

// multer setup for product images
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// ---------------- PRODUCTS ----------------

// GET all products
router.get("/", (req, res) => {
  const sql = "SELECT * FROM products";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Database error" });
    }

    res.json(result);
  });
});
// ADD PRODUCT
router.post("/", upload.single("image"), (req, res) => {
  const { name, description, price, quantity } = req.body;
  const image = req.file ? req.file.filename : null;

  if (!image) return res.status(400).json({ message: "Image required" });

  const sql = "INSERT INTO products (name, description, price, quantity, image) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, description, price, quantity, image], (err) => {
    if (err) return res.status(500).json({ message: err.sqlMessage });
    res.json({ message: "Product Added Successfully ✅" });
  });
});

// DELETE PRODUCT
router.delete("/:id", (req, res) => {
  const id = req.params.id;
  db.query("DELETE FROM products WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ message: err.sqlMessage });
    res.json({ message: "Product Deleted Successfully ❌" });
  });
});

// ---------------- ORDERS ----------------

// GET all orders
router.get("/orders", (req, res) => {

  const sql = "SELECT * FROM orders";

  db.query(sql, (err, result) => {

    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json(result);

  });

});

// GET all order items (with product name)
router.get("/items", (req, res) => {
  const sql = `
    SELECT oi.id, oi.order_id, oi.product_id, oi.quantity, oi.price,
           p.name as product_name
    FROM order_items oi
    JOIN products p ON oi.product_id = p.id
  `;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ message: err.sqlMessage });
    res.json(result);
  });
});
// PLACE ORDER
router.post("/place", (req, res) => {

  const { user_id, total_amount, cart_items } = req.body;

  console.log("DATA:", req.body); // 👈 check

  if (!cart_items || cart_items.length === 0) {
    return res.status(400).json({ message: "No order items ❌" });
  }

  const sql = "INSERT INTO orders (user_id, total_amount, order_date) VALUES (?, ?, NOW())";

  db.query(sql, [user_id, total_amount], (err, result) => {

    if (err) return res.status(500).json(err);

    const order_id = result.insertId;

    cart_items.forEach(item => {
      const itemSql =
        "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)";

      db.query(itemSql, [
        order_id,
        item.product_id,
        item.quantity,
        item.price
      ]);
    });

    res.json({ message: "Order placed ✅" });

  });

});

module.exports = router;


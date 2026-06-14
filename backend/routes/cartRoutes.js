const express = require("express");
const router = express.Router();
const db = require("../db");

// GET ALL CART (admin)
router.get("/", (req, res) => {
  db.query("SELECT * FROM cart", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// GET CART BY USER ID
router.get("/:userId", (req, res) => {

  const userId = req.params.userId;

  const sql = `
  SELECT 
    cart.id,
    cart.user_id,
    cart.product_id,
    cart.quantity,
    products.name,
    products.price
  FROM cart
  JOIN products ON cart.product_id = products.id
  WHERE cart.user_id = ?
  `;

  db.query(sql, [userId], (err, result) => {

    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json(result);

  });

});
// ADD TO CART
router.post("/add", (req, res) => {

  const { user_id, product_id, quantity } = req.body;

  const sql = "INSERT INTO cart (user_id, product_id, quantity) VALUES (?,?,?)";

  db.query(sql, [user_id, product_id, quantity], (err, result) => {

    if (err) return res.status(500).json(err);

    res.json({ message: "Product added to cart" });

  });

});
// UPDATE CART QUANTITY
router.put("/update/:id", (req, res) => {

  const id = req.params.id;
  const { quantity } = req.body;

  const sql = "UPDATE cart SET quantity=? WHERE id=?";

  db.query(sql, [quantity, id], (err, result) => {

    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json({ message: "Cart updated successfully" });

  });

});


// REMOVE FROM CART
router.delete("/remove/:id", (req, res) => {

  const id = req.params.id;

  const sql = "DELETE FROM cart WHERE id=?";

  db.query(sql, [id], (err, result) => {

    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json({ message: "Product removed from cart" });

  });

});
module.exports = router;
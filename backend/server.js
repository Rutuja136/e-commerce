const express = require("express");
const cors = require("cors");
const app = express();
const path = require("path");

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // serve images

// Routes
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const feedback = require("./routes/feedback");

app.use("/api/auth", authRoutes);       // users, register/login
app.use("/api/products", productRoutes); 
app.use("/api/cart", cartRoutes);
app.use("/api/order", orderRoutes);     // includes /items
app.use("/api/feedback",feedback);

app.listen(5000, () => console.log("Server running on port 5000 🔥"));
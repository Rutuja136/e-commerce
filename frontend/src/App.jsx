import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import ProManage from "./pages/Admin/ProManage"
import AddProduct from "./pages/Admin/AddProduct"
import DeleteProduct from "./pages/Admin/DeleteProduct"
import ViewProduct from "./pages/Admin/ViewProduct"
import Feedback from "./pages/Feedback";
import Register from "./pages/Register";
import Login from "./pages/Login";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/Admin";
import AdminProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

function App() {

  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <Router>

      {/* Navbar */}
      <nav style={{padding:"15px", background:"#1e3c72"}}>
        <Link to="/" style={link}>Home</Link>
        <Link to="/products" style={link}>Products</Link>
        <Link to="/cart" style={link}>Cart</Link>
        <Link to="/checkout" style={link}>Checkout</Link>
        <Link to="/ProManage" style={link}>ProManage</Link>
        <Link to="/Feedback" style={link}>Feedback</Link>
        <Link to="/login" style={link}>Login</Link>
        <Link to="/register" style={link}>Register</Link>
        <Link to="/AdminLogin" style={link}>Admin</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products cart={cart} setCart={setCart} />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        <Route path="/checkout" element={<Checkout cart={cart} setCart={setCart} />} />
        <Route path="/ProManage" element={<ProManage/>}/>
         <Route path="/admin/add" element={<AddProduct />} />
        <Route path="/admin/delete" element={<DeleteProduct />} />
        <Route path="/admin/view" element={<ViewProduct />} />
        <Route path="/Feedback" element={<Feedback/>}/>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/AdminLogin" element={<AdminLogin />} />
        <Route path="/Navbar" element={<Navbar/>}/>

        <Route
          path="/AdminDashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />
      </Routes>

    </Router>
  );
}

const link={
color:"white",
marginRight:"15px",
textDecoration:"none"
}

export default App;
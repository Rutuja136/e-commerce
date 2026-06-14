import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  

  return (
    <nav style={{ 
      padding: "10px", 
      background: "#eee", 
      display: "flex", 
      gap: "10px" 
    }}>
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>
      <Link to="/cart">Cart</Link>
      <Link to="/checkout">Checkout</Link>
      <Link to="/ProManage">ProManage</Link>

      
 <Link to="/AdminLogin">Admin</Link>
    </nav>
  );
};

export default Navbar;
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    users: [],
    products: [],
    cart: [],
    orders: [],
    orderItems: [],
    feedback: []   // ✅ Added
  });

  const [activeTable, setActiveTable] = useState("users");

  // Logout
  function logout(){
    localStorage.removeItem("adminLogin");
    navigate("/AdminLogin");
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, productsRes, cartRes, ordersRes, orderItemsRes, feedbackRes] =
          await Promise.all([
            axios.get("http://localhost:5000/api/auth/"),
            axios.get("http://localhost:5000/api/products/"),
            axios.get("http://localhost:5000/api/cart/"),
            axios.get("http://localhost:5000/api/order/orders"),
            axios.get("http://localhost:5000/api/order/items"),
            axios.get("http://localhost:5000/api/feedback/") // ✅ Added
          ]);

        setData({
          users: usersRes.data,
          products: productsRes.data,
          cart: cartRes.data,
          orders: ordersRes.data,
          orderItems: orderItemsRes.data,
          feedback: feedbackRes.data // ✅ Added
        });
      } catch (err) {
        console.error("Error fetching admin data:", err);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const buttonStyle = {
    padding: "10px 20px",
    margin: "5px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    background: "#3498db",
    color: "white"
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px"
  };

  const thTdStyle = {
    border: "1px solid #ccc",
    padding: "8px",
    textAlign: "center"
  };

  const renderTable = () => {
    switch (activeTable) {
      case "users":
        return (
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thTdStyle}>ID</th>
                <th style={thTdStyle}>Name</th>
                <th style={thTdStyle}>Email</th>
                <th style={thTdStyle}>Role</th>
                <th style={thTdStyle}>Password</th>
              </tr>
            </thead>
            <tbody>
              {data.users.map(u => (
                <tr key={u.id}>
                  <td style={thTdStyle}>{u.id}</td>
                  <td style={thTdStyle}>{u.name}</td>
                  <td style={thTdStyle}>{u.email}</td>
                  <td style={thTdStyle}>{u.role}</td>
                  <td style={thTdStyle}>{u.password}</td>
                </tr>
              ))}
            </tbody>
          </table>
        );

      case "products":
        return (
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thTdStyle}>ID</th>
                <th style={thTdStyle}>Name</th>
                <th style={thTdStyle}>Description</th>
                <th style={thTdStyle}>Price</th>
                <th style={thTdStyle}>Quantity</th>
                <th style={thTdStyle}>Image</th>
              </tr>
            </thead>
            <tbody>
              {data.products.map(p => (
                <tr key={p.id}>
                  <td style={thTdStyle}>{p.id}</td>
                  <td style={thTdStyle}>{p.name}</td>
                  <td style={thTdStyle}>{p.description}</td>
                  <td style={thTdStyle}>₹{p.price}</td>
                  <td style={thTdStyle}>{p.quantity}</td>
                  <td style={thTdStyle}>{p.image}</td>
                </tr>
              ))}
            </tbody>
          </table>
        );

      case "cart":
        return (
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thTdStyle}>ID</th>
                <th style={thTdStyle}>User ID</th>
                <th style={thTdStyle}>Product ID</th>
                <th style={thTdStyle}>Quantity</th>
              </tr>
            </thead>
            <tbody>
              {data.cart.map(c => (
                <tr key={c.id}>
                  <td style={thTdStyle}>{c.id}</td>
                  <td style={thTdStyle}>{c.user_id}</td>
                  <td style={thTdStyle}>{c.product_id}</td>
                  <td style={thTdStyle}>{c.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        );

      case "orders":
        return (
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thTdStyle}>ID</th>
                <th style={thTdStyle}>User ID</th>
                <th style={thTdStyle}>Total Amount</th>
                <th style={thTdStyle}>Order Date</th>
              </tr>
            </thead>
            <tbody>
              {data.orders.map(o => (
                <tr key={o.id}>
                  <td style={thTdStyle}>{o.id}</td>
                  <td style={thTdStyle}>{o.user_id}</td>
                  <td style={thTdStyle}>₹{o.total_amount}</td>
                  <td style={thTdStyle}>{o.order_date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        );

      case "orderItems":
        return (
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thTdStyle}>ID</th>
                <th style={thTdStyle}>Order ID</th>
                <th style={thTdStyle}>Product ID</th>
                <th style={thTdStyle}>Quantity</th>
                <th style={thTdStyle}>Price</th>
              </tr>
            </thead>
            <tbody>
              {data.orderItems.map(oi => (
                <tr key={oi.id}>
                  <td style={thTdStyle}>{oi.id}</td>
                  <td style={thTdStyle}>{oi.order_id}</td>
                  <td style={thTdStyle}>{oi.product_id}</td>
                  <td style={thTdStyle}>{oi.quantity}</td>
                  <td style={thTdStyle}>₹{oi.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        );

      // ✅ Feedback Table Added Only
      case "feedback":
        return (
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thTdStyle}>ID</th>
                <th style={thTdStyle}>Email</th>
                <th style={thTdStyle}>Rating</th>
                <th style={thTdStyle}>Message</th>
                
              </tr>
            </thead>
            <tbody>
              {data.feedback.map(f => (
                <tr key={f.id}>
                  <td style={thTdStyle}>{f.id}</td>
                  <td style={thTdStyle}>{f.email}</td>
                  <td style={thTdStyle}>{f.rating}</td>
                  <td style={thTdStyle}>{f.message}</td>
                 
                </tr>
              ))}
            </tbody>
          </table>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{ padding:"40px", background:"#f4f6f9", minHeight:"100vh" }}>
      
      <div style={{display:"flex", justifyContent:"space-between"}}>
        <h1>Admin Dashboard</h1>
        <button onClick={logout} style={{padding:"10px", background:"red", color:"white", border:"none"}}>
          Logout
        </button>
      </div>

      <div style={{textAlign:"center", marginTop:"20px"}}>
        <button style={buttonStyle} onClick={()=>setActiveTable("users")}>Users</button>
        <button style={buttonStyle} onClick={()=>setActiveTable("products")}>Products</button>
        <button style={buttonStyle} onClick={()=>setActiveTable("cart")}>Cart</button>
        <button style={buttonStyle} onClick={()=>setActiveTable("orders")}>Orders</button>
        <button style={buttonStyle} onClick={()=>setActiveTable("orderItems")}>Order Items</button>
        <button style={buttonStyle} onClick={()=>setActiveTable("feedback")}>Feedback</button>
      </div>

      {renderTable()}
    </div>
  );
};

export default AdminDashboard;
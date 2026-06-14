import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin(){

const [username,setUsername] = useState("");
const [password,setPassword] = useState("");
const navigate = useNavigate();

function login(e){
e.preventDefault();

if(username === "rutuja" && password === "rutu0136"){
localStorage.setItem("adminLogin","true");
navigate("/AdminDashboard");
}else{
alert("Invalid Admin Login");
}
}

return(
<div style={container}>
<div style={card}>
<h2>🛒 Ecommerce Admin</h2>

<form onSubmit={login}>
<input
type="text"
placeholder="Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
style={input}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
style={input}
/>

<button type="submit" style={button}>Sign In</button>
</form>
</div>
</div>
);
}

const container={
height:"100vh",
background:"linear-gradient(135deg,#1e3c72,#2a5298)",
display:"flex",
justifyContent:"center",
alignItems:"center"
}

const card={
background:"white",
padding:"40px",
borderRadius:"10px",
width:"300px",
textAlign:"center"
}

const input={
width:"100%",
padding:"10px",
margin:"10px 0"
}

const button={
width:"100%",
padding:"10px",
background:"#1e3c72",
color:"white",
border:"none"
}

export default AdminLogin;
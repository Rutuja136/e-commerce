import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // page open होताच /products page ला redirect करतो
    navigate("/products");
  }, [navigate]);

  return null; // काहीही render होत नाही
};

export default AdminDashboard;
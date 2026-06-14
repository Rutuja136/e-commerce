import { Navigate } from "react-router-dom";

const AdminProtectedRoute = ({ children }) => {
  const admin = localStorage.getItem("adminLogin");

  if (admin === "true") {
    return children;
  } else {
    return <Navigate to="/AdminLogin" />;
  }
};

export default AdminProtectedRoute;
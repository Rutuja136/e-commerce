// frontend/src/providers/AuthProvider.jsx
import React, { useState, useEffect } from "react";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // login function
  const login = (userData) => {
    setUser(userData); // safe setState
    localStorage.setItem("user", JSON.stringify(userData));
  };

  // logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  // localStorage read only once after mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      // delay setUser to next tick to avoid "synchronous state update" warning
      setTimeout(() => {
        setUser(JSON.parse(storedUser));
      }, 0);
    }
  }, []);

  // Pass user and functions as props to children
  return React.cloneElement(children, { user, login, logout });
};

export default AuthProvider;
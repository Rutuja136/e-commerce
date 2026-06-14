// frontend/src/api/storeApi.js
const API_URL = "http://localhost:5000/api";

// Auth APIs
export const registerUser = async (data) => {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const loginUser = async (data) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// Product APIs
export const getProductsApi = async () => {
  const res = await fetch(`${API_URL}/products`);
  return res.json();
};

export const addProductApi = async (data) => {
  const res = await fetch(`${API_URL}/products/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteProductApi = async (id) => {
  const res = await fetch(`${API_URL}/products/delete/${id}`, {
    method: "DELETE",
  });
  return res.json();
};

// Cart APIs
export const getCartApi = async (userId) => {
  const res = await fetch(`${API_URL}/cart/${userId}`);
  return res.json();
};

export const addToCartApi = async (data) => {
  const res = await fetch(`${API_URL}/cart/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const removeCartItemApi = async (id) => {
  const res = await fetch(`${API_URL}/cart/remove/${id}`, {
    method: "DELETE",
  });
  return res.json();
};

// Order API
export const checkoutApi = async (data) => {
  const res = await fetch(`${API_URL}/orders/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};
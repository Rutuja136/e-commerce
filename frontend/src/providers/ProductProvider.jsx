// frontend/src/providers/ProductProvider.jsx
import React, { useState, useEffect } from "react";
import { getProductsApi } from "../api/storeApi"; // तुमचा API call

const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  // Fetch products from API once on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProductsApi(); // API call
        // delay setProducts to next tick to avoid sync warnings
        setTimeout(() => {
          setProducts(data);
        }, 0);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  // Pass products and setter to children
  return React.cloneElement(children, { products, setProducts });
};

export default ProductProvider;
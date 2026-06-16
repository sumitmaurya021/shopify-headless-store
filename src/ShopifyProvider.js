import React, { createContext, useContext, useState, useEffect } from 'react';
import client from './shopifyClient';

const ShopifyContext = createContext();

export function useShopify() {
  const context = useContext(ShopifyContext);
  if (!context) {
    throw new Error('useShopify must be used within a GlobalProductsProvider');
  }
  return context;
}

export function GlobalProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch up to 250 products (maximum for Storefront API) instead of default 20
    client.product.fetchAll(250)
      .then((res) => {
        setProducts(res);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load products:", err);
        setLoading(false);
      });
  }, []);

  const value = {
    client,
    products,
    loading,
  };

  return (
    <ShopifyContext.Provider value={value}>
      {children}
    </ShopifyContext.Provider>
  );
}

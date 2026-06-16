import React, { createContext, useContext, useState, useEffect } from 'react';
import client from './shopifyClient';

const ShopifyContext = createContext();

export function useShopify() {
  const context = useContext(ShopifyContext);
  if (!context) {
    throw new Error('useShopify must be used within a ShopifyProvider');
  }
  return context;
}

export function ShopifyProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client.product.fetchAll()
      .then((res) => {
        setProducts(res);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load products:", err);
        setLoading(false);
      });

    client.checkout.create().then((res) => {
      setCart(res);
    });
  }, []);

  const addToCart = (variantId, quantity = 1) => {
    const itemsToAdd = [{ variantId, quantity }];
    return client.checkout.addLineItems(cart.id, itemsToAdd).then((updatedCart) => {
      setCart(updatedCart);
      return updatedCart;
    });
  };

  const removeFromCart = (lineItemId) => {
    return client.checkout.removeLineItems(cart.id, [lineItemId]).then((updatedCart) => {
      setCart(updatedCart);
      return updatedCart;
    });
  };

  const value = {
    client,
    products,
    cart,
    loading,
    addToCart,
    removeFromCart,
  };

  return (
    <ShopifyContext.Provider value={value}>
      {children}
    </ShopifyContext.Provider>
  );
}

import React, { createContext, useContext, useState, useEffect } from "react";

// 1️⃣ Create context
const CartContext = createContext();

// 2️⃣ Custom hook to use cart
export function useCart() {
  return useContext(CartContext);
}

// 3️⃣ Provider component
export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const stored = localStorage.getItem("cart");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + qty } : p
        );
      }
      return [...prev, { ...product, qty }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  const updateQty = (id, qty) => {
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty } : p)));
  };

  const clearCart = () => setCart([]);

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    totalItems: cart.reduce((s, p) => s + p.qty, 0),
    totalPrice: cart.reduce((s, p) => s + p.qty * p.price, 0),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

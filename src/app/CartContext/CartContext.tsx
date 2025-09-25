'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface CartContextType {
  numOfCartItems: number;
  setNumOfCartItems: (num: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [numOfCartItems, setNumOfCartItems] = useState(0);

  return (
    <CartContext.Provider value={{ numOfCartItems, setNumOfCartItems }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}

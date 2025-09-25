'use client';

import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";
import { CartProvider } from "./CartContext/CartContext";
import { WishProvider } from "./_Components/wishcontext/wishContext";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <CartProvider>
        <WishProvider>
          {children}
        </WishProvider>
      </CartProvider>
    </SessionProvider>
  );
}

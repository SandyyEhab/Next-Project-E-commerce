'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface WishContextType {
  numOfWishItems: number;
  setNumOfWishItems: (num: number) => void;
}

const WishContext = createContext<WishContextType | undefined>(undefined);

export function WishProvider({ children }: { children: ReactNode }) {
  const [numOfWishItems, setNumOfWishItems] = useState(0);

  return (
    <WishContext.Provider value={{ numOfWishItems, setNumOfWishItems }}>
      {children}
    </WishContext.Provider>
  );
}

export function useWish() {
  const context = useContext(WishContext);
  if (!context) throw new Error("useWish must be used within WishProvider");
  return context;
}

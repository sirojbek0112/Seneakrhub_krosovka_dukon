import React, { createContext, useContext, useEffect, useState } from 'react';
import { readStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';

interface WishlistContextValue {
  ids: string[];
  hasItem: (productId: string) => boolean;
  toggleItem: (productId: string) => boolean;
  removeItem: (productId: string) => void;
  count: number;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.WISHLIST, [])
  );

  useEffect(() => {
    writeStorage(STORAGE_KEYS.WISHLIST, ids);
  }, [ids]);

  const hasItem = (productId: string) => ids.includes(productId);

  const toggleItem = (productId: string): boolean => {
    let added = false;
    setIds((prev) => {
      if (prev.includes(productId)) {
        added = false;
        return prev.filter((id) => id !== productId);
      }
      added = true;
      return [...prev, productId];
    });
    return added;
  };

  const removeItem = (productId: string) => {
    setIds((prev) => prev.filter((id) => id !== productId));
  };

  return (
    <WishlistContext.Provider
      value={{ ids, hasItem, toggleItem, removeItem, count: ids.length }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error('useWishlist must be used within WishlistProvider');
  }
  return ctx;
}

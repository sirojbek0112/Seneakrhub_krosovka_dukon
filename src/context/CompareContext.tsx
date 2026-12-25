import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { readStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';

export const MAX_COMPARE_ITEMS = 4;

interface CompareContextValue {
  ids: string[];
  count: number;
  hasItem: (productId: string) => boolean;
  toggleItem: (productId: string) => { added: boolean; limitReached: boolean };
  removeItem: (productId: string) => void;
  clearCompare: () => void;
}

const CompareContext = createContext<CompareContextValue | null>(null);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.COMPARE, [])
  );

  useEffect(() => {
    writeStorage(STORAGE_KEYS.COMPARE, ids);
  }, [ids]);

  const hasItem = useCallback((productId: string) => ids.includes(productId), [ids]);

  const toggleItem = useCallback((productId: string) => {
    let added = false;
    let limitReached = false;
    setIds((prev) => {
      if (prev.includes(productId)) {
        added = false;
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= MAX_COMPARE_ITEMS) {
        limitReached = true;
        return prev;
      }
      added = true;
      return [...prev, productId];
    });
    return { added, limitReached };
  }, []);

  const removeItem = useCallback((productId: string) => {
    setIds((prev) => prev.filter((id) => id !== productId));
  }, []);

  const clearCompare = useCallback(() => {
    setIds([]);
  }, []);

  const value = useMemo(
    () => ({ ids, count: ids.length, hasItem, toggleItem, removeItem, clearCompare }),
    [ids, hasItem, toggleItem, removeItem, clearCompare]
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare(): CompareContextValue {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error('useCompare must be used within CompareProvider');
  return ctx;
}

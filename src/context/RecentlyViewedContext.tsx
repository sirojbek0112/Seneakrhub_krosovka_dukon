import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { readStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';

const MAX_RECENT = 8;

interface RecentlyViewedContextValue {
  ids: string[];
  trackView: (productId: string) => void;
  clearHistory: () => void;
}

const RecentlyViewedContext = createContext<RecentlyViewedContextValue | null>(null);

export function RecentlyViewedProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.RECENTLY_VIEWED, [])
  );

  useEffect(() => {
    writeStorage(STORAGE_KEYS.RECENTLY_VIEWED, ids);
  }, [ids]);

  const trackView = useCallback((productId: string) => {
    setIds((prev) => {
      if (prev[0] === productId) return prev;
      return [productId, ...prev.filter((id) => id !== productId)].slice(0, MAX_RECENT);
    });
  }, []);

  const clearHistory = useCallback(() => {
    setIds([]);
  }, []);

  const value = useMemo(
    () => ({ ids, trackView, clearHistory }),
    [ids, trackView, clearHistory]
  );

  return (
    <RecentlyViewedContext.Provider value={value}>
      {children}
    </RecentlyViewedContext.Provider>
  );
}

export function useRecentlyViewed(): RecentlyViewedContextValue {
  const ctx = useContext(RecentlyViewedContext);
  if (!ctx) throw new Error('useRecentlyViewed must be used within RecentlyViewedProvider');
  return ctx;
}

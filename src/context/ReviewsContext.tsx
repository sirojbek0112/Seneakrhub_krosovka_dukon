import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ProductReview } from '../data/products';
import { readStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';

type ReviewMap = Record<string, ProductReview[]>;

interface ReviewsContextValue {
  getProductReviews: (productId: string, seedReviews: ProductReview[]) => ProductReview[];
  addReview: (
    productId: string,
    review: Omit<ProductReview, 'id' | 'date'>
  ) => ProductReview;
}

const ReviewsContext = createContext<ReviewsContextValue | null>(null);

export function ReviewsProvider({ children }: { children: React.ReactNode }) {
  const [customReviews, setCustomReviews] = useState<ReviewMap>(() =>
    readStorage<ReviewMap>(STORAGE_KEYS.REVIEWS, {})
  );

  useEffect(() => {
    writeStorage(STORAGE_KEYS.REVIEWS, customReviews);
  }, [customReviews]);

  const getProductReviews = useCallback(
    (productId: string, seedReviews: ProductReview[]): ProductReview[] => {
      const added = customReviews[productId] || [];
      return [...added, ...seedReviews];
    },
    [customReviews]
  );

  const addReview = useCallback(
    (productId: string, incoming: Omit<ProductReview, 'id' | 'date'>): ProductReview => {
      const created: ProductReview = {
        ...incoming,
        id: `demo-${Date.now()}`,
        date: new Date().toLocaleDateString('en-US', {
          month: 'long',
          year: 'numeric',
        }),
      };
      setCustomReviews((prev) => ({
        ...prev,
        [productId]: [created, ...(prev[productId] || [])],
      }));
      return created;
    },
    []
  );

  const value = useMemo(
    () => ({ getProductReviews, addReview }),
    [getProductReviews, addReview]
  );

  return <ReviewsContext.Provider value={value}>{children}</ReviewsContext.Provider>;
}

export function useReviews(): ReviewsContextValue {
  const ctx = useContext(ReviewsContext);
  if (!ctx) throw new Error('useReviews must be used within ReviewsProvider');
  return ctx;
}

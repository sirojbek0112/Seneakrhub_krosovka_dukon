import { useMemo, useState } from 'react';
import { ALL_CATEGORIES, CategoryOption, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export function NewArrivalsPage() {
  const [category, setCategory] = useState<CategoryOption | 'All'>('All');

  const items = useMemo(() => {
    const newest = [...PRODUCTS].sort((a, b) => b.releasedAt.localeCompare(a.releasedAt));
    if (category === 'All') return newest.filter((p) => p.isNewArrival || p.releasedAt >= '2026-11-15');
    return newest.filter((p) => p.category === category);
  }, [category]);

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
      <div className="pb-8 border-b border-[#101010]/10 dark:border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
            Winter 2026 Drops
          </p>
          <h1 className="mt-2 font-display font-bold uppercase text-5xl sm:text-6xl lg:text-7xl leading-[0.92]">
            New Arrivals
          </h1>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto pb-1">
          {(['All', ...ALL_CATEGORIES] as const).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#101010] text-[#F5F5F0] dark:bg-[#D6FF35] dark:text-[#101010]'
                    : 'text-[#5A5A5A] dark:text-[#9A9A9A] hover:bg-[#101010]/5 dark:hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

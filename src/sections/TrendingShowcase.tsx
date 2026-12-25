import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ALL_BRANDS, BrandName, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { CINEMA_EASE } from '../animations/variants';

export function TrendingShowcase() {
  const [selectedBrand, setSelectedBrand] = useState<BrandName | 'All'>('All');

  const items = useMemo(() => {
    const base = PRODUCTS.filter((p) => p.isTrending || p.popularity >= 88);
    if (selectedBrand === 'All') return base.slice(0, 6);
    const filtered = PRODUCTS.filter((p) => p.brand === selectedBrand);
    return filtered;
  }, [selectedBrand]);

  return (
    <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24 border-t border-[#101010]/10 dark:border-white/10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
            Most Requested
          </p>
          <h2 className="mt-2 font-display font-bold uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.95]">
            Trending Sneakers
          </h2>
        </div>

        <div
          className="flex items-center gap-1 overflow-x-auto pb-1 -mx-1 px-1"
          role="tablist"
          aria-label="Filter trending sneakers by brand"
        >
          {(['All', ...ALL_BRANDS] as const).map((brand) => {
            const active = selectedBrand === brand;
            return (
              <button
                key={brand}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedBrand(brand)}
                className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#101010] text-[#F5F5F0] dark:bg-[#D6FF35] dark:text-[#101010]'
                    : 'text-[#5A5A5A] dark:text-[#9A9A9A] hover:text-[#101010] dark:hover:text-[#F5F5F0] hover:bg-[#101010]/5 dark:hover:bg-white/5'
                }`}
              >
                {brand}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        key={selectedBrand}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CINEMA_EASE }}
        className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10"
      >
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </motion.div>

      <div className="mt-12 flex justify-center">
        <Link
          to="/discover"
          className="inline-flex items-center gap-3 px-7 py-3.5 border border-[#101010] dark:border-white/25 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#101010] hover:text-[#F5F5F0] dark:hover:bg-[#D6FF35] dark:hover:border-[#D6FF35] dark:hover:text-[#101010] transition-colors whitespace-nowrap"
        >
          <span>Shop Full Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}

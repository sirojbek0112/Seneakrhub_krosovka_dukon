import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  ALL_BRANDS,
  ALL_CATEGORIES,
  ALL_COLORS,
  ALL_GENDERS,
  BrandName,
  CategoryOption,
  GenderOption,
  PRODUCTS,
} from '../data/products';
import { Breadcrumb } from '../components/Breadcrumb';
import { ProductCard } from '../components/ProductCard';

export function FinderPage() {
  const [style, setStyle] = useState<CategoryOption | null>(null);
  const [brand, setBrand] = useState<BrandName | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [usage, setUsage] = useState<GenderOption | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(280);

  const ranked = useMemo(() => {
    return PRODUCTS.map((product) => {
      let score = 0;
      let criteria = 0;

      if (style) {
        criteria += 1;
        if (product.category === style) score += 1;
      }
      if (brand) {
        criteria += 1;
        if (product.brand === brand) score += 1;
      }
      if (color) {
        criteria += 1;
        if (product.colorways.some((c) => c.name === color)) score += 1;
      }
      if (usage) {
        criteria += 1;
        if (product.gender === usage || product.gender === 'Unisex') score += 1;
      }
      criteria += 1;
      if (product.price <= maxPrice) score += 1;

      return { product, score, matchRatio: criteria > 0 ? score / criteria : 1 };
    })
      .filter((entry) => entry.score > 0 && entry.product.price <= maxPrice)
      .sort((a, b) => b.score - a.score || b.product.popularity - a.product.popularity);
  }, [style, brand, color, usage, maxPrice]);

  const reset = () => {
    setStyle(null);
    setBrand(null);
    setColor(null);
    setUsage(null);
    setMaxPrice(280);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Sneaker Finder' }]} />

      <div className="mt-6 pb-8 border-b border-[#101010]/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
            Interactive Matching
          </p>
          <h1 className="mt-2 font-display font-bold uppercase text-5xl sm:text-6xl leading-[0.94]">
            Sneaker Finder
          </h1>
          <p className="mt-3 text-sm text-[#5A5A5A] dark:text-[#A8A8A8] max-w-xl">
            Answer five quick preferences below to narrow our catalog down to your best matching silhouettes.
          </p>
        </div>

        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] border border-[#101010]/20 dark:border-white/20 hover:border-[#101010] dark:hover:border-[#D6FF35] cursor-pointer whitespace-nowrap self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Answers</span>
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-8">
          <div className="pb-6 border-b border-[#101010]/10 dark:border-white/10">
            <h2 className="text-xs font-mono uppercase tracking-[0.12em] text-[#858585] mb-3">
              01. Which style fits you?
            </h2>
            <div className="flex flex-wrap gap-2">
              {ALL_CATEGORIES.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setStyle(style === opt ? null : opt)}
                  className={`px-4 py-2 text-xs font-medium border cursor-pointer transition-colors ${
                    style === opt
                      ? 'bg-[#101010] text-[#F5F5F0] border-[#101010] dark:bg-[#D6FF35] dark:text-[#101010] dark:border-[#D6FF35]'
                      : 'border-[#101010]/15 dark:border-white/15 hover:border-[#101010] dark:hover:border-white/60'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="pb-6 border-b border-[#101010]/10 dark:border-white/10">
            <h2 className="text-xs font-mono uppercase tracking-[0.12em] text-[#858585] mb-3">
              02. Preferred brand?
            </h2>
            <div className="flex flex-wrap gap-2">
              {ALL_BRANDS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setBrand(brand === opt ? null : opt)}
                  className={`px-4 py-2 text-xs font-medium border cursor-pointer transition-colors ${
                    brand === opt
                      ? 'bg-[#101010] text-[#F5F5F0] border-[#101010] dark:bg-[#D6FF35] dark:text-[#101010] dark:border-[#D6FF35]'
                      : 'border-[#101010]/15 dark:border-white/15 hover:border-[#101010] dark:hover:border-white/60'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="pb-6 border-b border-[#101010]/10 dark:border-white/10">
            <h2 className="text-xs font-mono uppercase tracking-[0.12em] text-[#858585] mb-3">
              03. Favorite color tone?
            </h2>
            <div className="flex flex-wrap gap-2">
              {ALL_COLORS.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColor(color === c.name ? null : c.name)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs border cursor-pointer transition-colors ${
                    color === c.name
                      ? 'border-[#101010] dark:border-[#D6FF35] bg-[#101010]/5 dark:bg-white/10 font-semibold'
                      : 'border-[#101010]/15 dark:border-white/15'
                  }`}
                >
                  <span
                    className="w-3 h-3 border border-black/25 dark:border-white/25"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span>{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pb-6 border-b border-[#101010]/10 dark:border-white/10">
            <h2 className="text-xs font-mono uppercase tracking-[0.12em] text-[#858585] mb-3">
              04. Who will wear them?
            </h2>
            <div className="flex flex-wrap gap-2">
              {ALL_GENDERS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setUsage(usage === g ? null : g)}
                  className={`px-4 py-2 text-xs font-medium border cursor-pointer transition-colors ${
                    usage === g
                      ? 'bg-[#101010] text-[#F5F5F0] border-[#101010] dark:bg-[#D6FF35] dark:text-[#101010] dark:border-[#D6FF35]'
                      : 'border-[#101010]/15 dark:border-white/15'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-mono uppercase tracking-[0.12em] text-[#858585]">
                05. Budget ceiling
              </h2>
              <span className="font-mono text-sm tabular-nums">${maxPrice}</span>
            </div>
            <input
              type="range"
              min={165}
              max={300}
              step={5}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#D6FF35] cursor-pointer"
              aria-label="Maximum sneaker budget"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="flex items-center justify-between mb-6 text-xs text-[#858585]">
            <span className="font-mono uppercase tracking-[0.1em]">
              Matching Recommendations
            </span>
            <span className="font-mono tabular-nums">{ranked.length} matches</span>
          </div>

          {ranked.length === 0 ? (
            <div className="py-20 px-6 border border-[#101010]/10 dark:border-white/10 text-center">
              <h3 className="font-display text-3xl uppercase">No exact match found</h3>
              <p className="mt-2 text-sm text-[#858585]">
                Try raising your budget or relaxing one of your preferences.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-6 px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] bg-[#D6FF35] text-[#101010] cursor-pointer"
              >
                Reset Preferences
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10">
              {ranked.slice(0, 6).map(({ product }) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

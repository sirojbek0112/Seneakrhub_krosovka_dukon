import {
  ALL_BRANDS,
  ALL_CATEGORIES,
  ALL_COLORS,
  ALL_GENDERS,
  ALL_SIZES,
  BrandName,
  CategoryOption,
  GenderOption,
} from '../data/products';

export type AvailabilityFilter = 'all' | 'in-stock' | 'out-of-stock';

export interface FilterState {
  brands: BrandName[];
  minPrice: number;
  maxPrice: number;
  size: number | null;
  color: string | null;
  gender: GenderOption | null;
  category: CategoryOption | null;
  availability: AvailabilityFilter;
}

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  resultCount: number;
}

export function FilterSidebar({
  filters,
  onChange,
  onReset,
  resultCount,
}: FilterSidebarProps) {
  const toggleBrand = (brand: BrandName) => {
    const exists = filters.brands.includes(brand);
    onChange({
      ...filters,
      brands: exists
        ? filters.brands.filter((b) => b !== brand)
        : [...filters.brands, brand],
    });
  };

  const hasActiveFilters =
    filters.brands.length > 0 ||
    filters.minPrice > 150 ||
    filters.maxPrice < 300 ||
    filters.size !== null ||
    filters.color !== null ||
    filters.gender !== null ||
    filters.category !== null ||
    filters.availability !== 'all';

  return (
    <aside className="flex flex-col gap-7 text-sm">
      <div className="flex items-center justify-between pb-4 border-b border-[#101010]/10 dark:border-white/10">
        <div>
          <h2 className="font-display text-xl uppercase tracking-wide">Filters</h2>
          <p className="text-xs text-[#858585] mt-0.5 tabular-nums">
            {resultCount} silhouettes
          </p>
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-medium underline underline-offset-4 hover:text-[#101010] dark:hover:text-[#D6FF35] cursor-pointer"
          >
            Reset all
          </button>
        )}
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-3">
          Brand
        </h3>
        <div className="flex flex-col gap-2">
          {ALL_BRANDS.map((brand) => {
            const active = filters.brands.includes(brand);
            return (
              <button
                key={brand}
                type="button"
                onClick={() => toggleBrand(brand)}
                className="flex items-center justify-between py-1 text-left cursor-pointer group"
              >
                <span
                  className={
                    active
                      ? 'font-semibold text-[#101010] dark:text-[#D6FF35]'
                      : 'text-[#4A4A4A] dark:text-[#B0B0B0] group-hover:text-[#101010] dark:group-hover:text-[#F5F5F0]'
                  }
                >
                  {brand}
                </span>
                <span
                  className={`w-4 h-4 border transition-colors ${
                    active
                      ? 'bg-[#D6FF35] border-[#101010] dark:border-[#D6FF35]'
                      : 'border-[#101010]/25 dark:border-white/25'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-5 border-t border-[#101010]/10 dark:border-white/10">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858585]">
            Price Range
          </h3>
          <span className="font-mono text-xs tabular-nums">
            ${filters.minPrice}–${filters.maxPrice}
          </span>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-[11px] text-[#858585]">Min: ${filters.minPrice}</label>
            <input
              type="range"
              min={150}
              max={280}
              step={5}
              value={filters.minPrice}
              onChange={(e) => {
                const val = Number(e.target.value);
                onChange({
                  ...filters,
                  minPrice: Math.min(val, filters.maxPrice - 10),
                });
              }}
              className="w-full accent-[#D6FF35] cursor-pointer"
              aria-label="Minimum price filter"
            />
          </div>
          <div>
            <label className="text-[11px] text-[#858585]">Max: ${filters.maxPrice}</label>
            <input
              type="range"
              min={160}
              max={300}
              step={5}
              value={filters.maxPrice}
              onChange={(e) => {
                const val = Number(e.target.value);
                onChange({
                  ...filters,
                  maxPrice: Math.max(val, filters.minPrice + 10),
                });
              }}
              className="w-full accent-[#D6FF35] cursor-pointer"
              aria-label="Maximum price filter"
            />
          </div>
        </div>
      </div>

      <div className="pt-5 border-t border-[#101010]/10 dark:border-white/10">
        <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-3">
          Availability
        </h3>
        <div className="flex flex-wrap gap-2">
          {(
            [
              { value: 'all', label: 'All' },
              { value: 'in-stock', label: 'In Stock' },
              { value: 'out-of-stock', label: 'Sold Out' },
            ] as const
          ).map((option) => {
            const active = filters.availability === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onChange({ ...filters, availability: option.value })}
                className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#101010] text-[#F5F5F0] border-[#101010] dark:bg-[#D6FF35] dark:text-[#101010] dark:border-[#D6FF35]'
                    : 'border-[#101010]/15 dark:border-white/15 hover:border-[#101010] dark:hover:border-white/50'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-5 border-t border-[#101010]/10 dark:border-white/10">
        <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-3">
          Size (US)
        </h3>
        <div className="grid grid-cols-4 gap-2">
          {ALL_SIZES.map((size) => {
            const active = filters.size === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => onChange({ ...filters, size: active ? null : size })}
                className={`py-2 text-xs font-mono tabular-nums border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#101010] text-[#F5F5F0] border-[#101010] dark:bg-[#D6FF35] dark:text-[#101010] dark:border-[#D6FF35]'
                    : 'border-[#101010]/15 dark:border-white/15 hover:border-[#101010] dark:hover:border-white/50'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-5 border-t border-[#101010]/10 dark:border-white/10">
        <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-3">
          Color
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {ALL_COLORS.map((c) => {
            const active = filters.color === c.name;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => onChange({ ...filters, color: active ? null : c.name })}
                title={c.name}
                className={`flex items-center gap-2 px-2.5 py-1.5 text-xs border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#101010] dark:border-[#D6FF35] bg-[#101010]/5 dark:bg-white/10'
                    : 'border-[#101010]/15 dark:border-white/15 hover:border-[#101010]/40 dark:hover:border-white/40'
                }`}
              >
                <span
                  className="w-3 h-3 border border-black/20 dark:border-white/20 shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-5 border-t border-[#101010]/10 dark:border-white/10">
        <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-3">
          Gender
        </h3>
        <div className="flex flex-wrap gap-2">
          {ALL_GENDERS.map((g) => {
            const active = filters.gender === g;
            return (
              <button
                key={g}
                type="button"
                onClick={() => onChange({ ...filters, gender: active ? null : g })}
                className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#101010] text-[#F5F5F0] border-[#101010] dark:bg-[#D6FF35] dark:text-[#101010] dark:border-[#D6FF35]'
                    : 'border-[#101010]/15 dark:border-white/15 hover:border-[#101010] dark:hover:border-white/50'
                }`}
              >
                {g}
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-5 border-t border-[#101010]/10 dark:border-white/10">
        <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-3">
          Category
        </h3>
        <div className="flex flex-wrap gap-2">
          {ALL_CATEGORIES.map((cat) => {
            const active = filters.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onChange({ ...filters, category: active ? null : cat })}
                className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#101010] text-[#F5F5F0] border-[#101010] dark:bg-[#D6FF35] dark:text-[#101010] dark:border-[#D6FF35]'
                    : 'border-[#101010]/15 dark:border-white/15 hover:border-[#101010] dark:hover:border-white/50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/ProductCardSkeleton';
import { FilterSidebar, FilterState } from '../components/FilterSidebar';
import { Breadcrumb } from '../components/Breadcrumb';
import { CINEMA_EASE } from '../animations/variants';

type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc';

const INITIAL_FILTERS: FilterState = {
  brands: [],
  minPrice: 150,
  maxPrice: 300,
  size: null,
  color: null,
  gender: null,
  category: null,
  availability: 'all',
};

export function DiscoverPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialSort = (searchParams.get('sort') as SortOption) || 'popular';

  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState<SortOption>(
    ['popular', 'newest', 'price-asc', 'price-desc'].includes(initialSort)
      ? initialSort
      : 'popular'
  );
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 260);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const paramQ = searchParams.get('q');
    if (paramQ !== null && paramQ !== query) {
      setQuery(paramQ);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (trimmed) {
        const match =
          product.name.toLowerCase().includes(trimmed) ||
          product.brand.toLowerCase().includes(trimmed) ||
          product.category.toLowerCase().includes(trimmed) ||
          product.shortDescription.toLowerCase().includes(trimmed);
        if (!match) return false;
      }

      if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
        return false;
      }

      if (product.price < filters.minPrice || product.price > filters.maxPrice) {
        return false;
      }

      if (filters.availability === 'in-stock' && !product.inStock) return false;
      if (filters.availability === 'out-of-stock' && product.inStock) return false;

      if (filters.size !== null && !product.sizes.includes(filters.size)) {
        return false;
      }

      if (
        filters.color !== null &&
        !product.colorways.some(
          (cw) => cw.name.toLowerCase() === filters.color!.toLowerCase()
        )
      ) {
        return false;
      }

      if (filters.gender !== null && product.gender !== filters.gender) {
        return false;
      }

      if (filters.category !== null && product.category !== filters.category) {
        return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sort === 'popular') {
      sorted.sort((a, b) => b.popularity - a.popularity);
    } else if (sort === 'newest') {
      sorted.sort((a, b) => b.releasedAt.localeCompare(a.releasedAt));
    } else if (sort === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    }

    return sorted;
  }, [query, filters, sort]);

  const resetAll = () => {
    setFilters(INITIAL_FILTERS);
    setQuery('');
    setSearchParams({});
  };

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Discover' }]} />

      <div className="mt-5 pb-8 border-b border-[#101010]/10 dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
            Catalog
          </p>
          <div className="flex items-center gap-4 text-xs font-medium">
            <Link to="/finder" className="underline underline-offset-4 hover:text-[#101010] dark:hover:text-[#D6FF35]">
              Sneaker Finder
            </Link>
            <Link to="/deals" className="underline underline-offset-4 hover:text-[#101010] dark:hover:text-[#D6FF35]">
              Special Deals
            </Link>
            <Link to="/compare" className="underline underline-offset-4 hover:text-[#101010] dark:hover:text-[#D6FF35]">
              Compare
            </Link>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h1 className="font-display font-bold uppercase text-5xl sm:text-6xl lg:text-7xl leading-[0.92]">
            Discover Sneakers
          </h1>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-72">
              <Search className="w-4 h-4 text-[#858585] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  const val = e.target.value;
                  setQuery(val);
                  if (val.trim()) {
                    setSearchParams({ q: val, sort });
                  } else {
                    setSearchParams({ sort });
                  }
                }}
                placeholder="Search model or brand..."
                aria-label="Filter catalog by keyword"
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#ECECE6] dark:bg-[#171717] border border-[#101010]/10 dark:border-white/10 focus:border-[#101010] dark:focus:border-[#D6FF35] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSearchParams({ sort });
                  }}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#858585] hover:text-[#101010] dark:hover:text-[#F5F5F0] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                aria-label="Sort sneakers"
                className="px-3.5 py-2.5 text-sm bg-[#ECECE6] dark:bg-[#171717] border border-[#101010]/10 dark:border-white/10 focus:border-[#101010] dark:focus:border-[#D6FF35] focus:outline-none cursor-pointer"
              >
                <option value="popular">Popular</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] bg-[#101010] text-[#F5F5F0] dark:bg-[#D6FF35] dark:text-[#101010] whitespace-nowrap cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Filters</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="hidden lg:block lg:col-span-3">
          <div className="sticky top-28">
            <FilterSidebar
              filters={filters}
              onChange={setFilters}
              onReset={resetAll}
              resultCount={filteredProducts.length}
            />
          </div>
        </div>

        <div className="lg:col-span-9">
          <div className="flex items-center justify-between text-xs text-[#858585] mb-6 tabular-nums">
            <span>Showing {filteredProducts.length} of {PRODUCTS.length} products</span>
            {(filters.brands.length > 0 ||
              filters.minPrice > 150 ||
              filters.maxPrice < 300 ||
              filters.availability !== 'all' ||
              filters.size !== null ||
              filters.color !== null ||
              filters.gender !== null ||
              filters.category !== null ||
              query.trim()) && (
              <button
                type="button"
                onClick={resetAll}
                className="underline underline-offset-4 hover:text-[#101010] dark:hover:text-[#D6FF35] cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-24 px-6 border border-[#101010]/10 dark:border-white/10 text-center">
              <h2 className="font-display text-3xl uppercase tracking-wide">
                No sneakers match these filters
              </h2>
              <p className="mt-2 text-sm text-[#858585] max-w-md mx-auto">
                Try widening your price limit, selecting another size, or clearing your search term.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-6 px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] bg-[#101010] text-[#F5F5F0] dark:bg-[#D6FF35] dark:text-[#101010] cursor-pointer"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.34, ease: CINEMA_EASE }}
              className="fixed top-0 left-0 bottom-0 z-[80] w-full max-w-xs bg-[#F5F5F0] dark:bg-[#101010] p-6 overflow-y-auto border-r border-[#101010]/10 dark:border-white/10 lg:hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-display text-2xl uppercase">Refine Results</span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="w-10 h-10 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <FilterSidebar
                filters={filters}
                onChange={setFilters}
                onReset={resetAll}
                resultCount={filteredProducts.length}
              />
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="mt-8 w-full py-3.5 text-xs font-bold uppercase tracking-[0.1em] bg-[#101010] text-[#F5F5F0] dark:bg-[#D6FF35] dark:text-[#101010] cursor-pointer"
              >
                Show {filteredProducts.length} results
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

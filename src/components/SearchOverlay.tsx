import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatPrice } from '../utils/format';
import { SmartImage } from './SmartImage';
import { CINEMA_EASE } from '../animations/variants';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = 'hidden';
    } else {
      setQuery('');
      setActiveIndex(0);
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS.slice(0, 5);
    return PRODUCTS.filter(
      (product) =>
        product.name.toLowerCase().includes(trimmed) ||
        product.brand.toLowerCase().includes(trimmed) ||
        product.category.toLowerCase().includes(trimmed) ||
        product.sku.toLowerCase().includes(trimmed)
    );
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          results.length ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (event.key === 'Enter' && results[activeIndex]) {
        event.preventDefault();
        navigate(`/product/${results[activeIndex].slug}`);
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, results, activeIndex, navigate, onClose]);

  const handleSelect = (slug: string) => {
    navigate(`/product/${slug}`);
    onClose();
  };

  const handleViewAll = () => {
    const q = query.trim();
    navigate(q ? `/discover?q=${encodeURIComponent(q)}` : '/discover');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: CINEMA_EASE }}
          className="fixed inset-0 z-[85] bg-[#101010]/75 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Search sneakers"
        >
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: CINEMA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-[#F5F5F0] dark:bg-[#141414] text-[#101010] dark:text-[#F5F5F0] border border-[#101010]/10 dark:border-white/10 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-4 px-6 py-5 border-b border-[#101010]/10 dark:border-white/10">
              <Search className="w-5 h-5 text-[#858585] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by sneaker name, brand, or category..."
                className="w-full bg-transparent text-base sm:text-lg placeholder:text-[#858585] focus:outline-none"
                aria-label="Search input"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs text-[#858585] hover:text-[#101010] dark:hover:text-[#F5F5F0] whitespace-nowrap cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-9 h-9 flex items-center justify-center hover:bg-[#101010]/5 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#101010]/10 dark:divide-white/10">
              <div className="px-6 py-3 flex items-center justify-between text-xs text-[#858585]">
                <span>{query.trim() ? `${results.length} matching results` : 'Suggested silhouettes'}</span>
                <span className="hidden sm:inline font-mono">↑ ↓ Navigate · Enter Open · Esc Close</span>
              </div>

              {results.length === 0 ? (
                <div className="px-6 py-14 text-center">
                  <p className="font-display text-2xl uppercase tracking-wide">No matching sneakers</p>
                  <p className="text-sm text-[#858585] mt-2">
                    Try searching for Nike, Adidas, Jordan, New Balance, Puma, or Asics.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="mt-5 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] bg-[#101010] text-[#F5F5F0] dark:bg-[#D6FF35] dark:text-[#101010] cursor-pointer"
                  >
                    Reset search
                  </button>
                </div>
              ) : (
                results.map((product, index) => (
                  <button
                    key={product.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => handleSelect(product.slug)}
                    className={`w-full px-6 py-3.5 flex items-center gap-4 text-left transition-colors cursor-pointer ${
                      activeIndex === index
                        ? 'bg-[#ECECE6] dark:bg-[#1F1F1F]'
                        : 'hover:bg-[#ECECE6]/70 dark:hover:bg-[#1B1B1B]'
                    }`}
                  >
                    <div className="w-20 h-16 shrink-0 overflow-hidden bg-[#EAEAE4] dark:bg-[#1C1C1C]">
                      <SmartImage
                        src={product.colorways[0].image}
                        alt={product.name}
                        objectPosition={product.colorways[0].objectPosition}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#858585]">
                        {product.brand} · {product.category}
                      </p>
                      <p className="text-sm sm:text-base font-semibold truncate">{product.name}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-mono tabular-nums">{formatPrice(product.price)}</p>
                      {!product.inStock && (
                        <p className="text-[11px] text-[#858585]">Sold out</p>
                      )}
                    </div>
                  </button>
                ))
              )}
            </div>

            {results.length > 0 && (
              <div className="px-6 py-4 border-t border-[#101010]/10 dark:border-white/10 flex items-center justify-end">
                <button
                  type="button"
                  onClick={handleViewAll}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] hover:text-[#101010] dark:hover:text-[#D6FF35] transition-colors cursor-pointer"
                >
                  <span>Explore full catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

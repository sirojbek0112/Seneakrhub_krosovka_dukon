import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { PRODUCTS } from '../data/products';
import { SmartImage } from './SmartImage';
import { CINEMA_EASE } from '../animations/variants';

export function CompareBar() {
  const { ids, removeItem, clearCompare } = useCompare();

  const selectedProducts = ids
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is (typeof PRODUCTS)[number] => Boolean(p));

  return (
    <AnimatePresence>
      {selectedProducts.length > 0 && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.3, ease: CINEMA_EASE }}
          className="fixed bottom-4 left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-[65] bg-[#101010] text-[#F5F5F0] border border-white/15 shadow-2xl px-4 py-3 flex items-center gap-4 max-w-2xl"
        >
          <div className="flex items-center gap-2 overflow-x-auto">
            {selectedProducts.map((p) => (
              <div
                key={p.id}
                className="relative w-12 h-9 shrink-0 bg-[#1D1D1D] overflow-hidden group"
              >
                <SmartImage
                  src={p.colorways[0].image}
                  alt={p.name}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeItem(p.id)}
                  aria-label={`Remove ${p.name} from compare`}
                  className="absolute inset-0 bg-black/65 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="hidden sm:block text-xs font-mono text-[#A8A8A8] whitespace-nowrap tabular-nums">
            {selectedProducts.length} / 4 selected
          </div>

          <div className="ml-auto flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={clearCompare}
              className="text-xs text-[#9A9A9A] hover:text-white px-2 py-1 cursor-pointer"
            >
              Clear
            </button>
            <Link
              to="/compare"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#D6FF35] text-[#101010] text-xs font-bold uppercase tracking-[0.08em] hover:bg-[#C4EE22] transition-colors whitespace-nowrap"
            >
              <span>Compare</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

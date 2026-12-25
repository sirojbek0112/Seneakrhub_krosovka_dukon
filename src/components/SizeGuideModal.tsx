import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { CINEMA_EASE } from '../animations/variants';

const SIZE_ROWS = [
  { eu: 40, usMen: 7, usWomen: 8.5, uk: 6, cm: 25.0 },
  { eu: 40.5, usMen: 7.5, usWomen: 9, uk: 6.5, cm: 25.5 },
  { eu: 41, usMen: 8, usWomen: 9.5, uk: 7, cm: 26.0 },
  { eu: 42, usMen: 8.5, usWomen: 10, uk: 7.5, cm: 26.5 },
  { eu: 42.5, usMen: 9, usWomen: 10.5, uk: 8, cm: 27.0 },
  { eu: 43, usMen: 9.5, usWomen: 11, uk: 8.5, cm: 27.5 },
  { eu: 44, usMen: 10, usWomen: 11.5, uk: 9, cm: 28.0 },
  { eu: 44.5, usMen: 10.5, usWomen: 12, uk: 9.5, cm: 28.5 },
  { eu: 45, usMen: 11, usWomen: 12.5, uk: 10, cm: 29.0 },
  { eu: 46, usMen: 12, usWomen: 13.5, uk: 11, cm: 30.0 },
  { eu: 47.5, usMen: 13, usWomen: 14.5, uk: 12, cm: 31.0 },
];

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export function SizeGuideModal({ open, onClose }: SizeGuideModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Sneaker size guide"
          className="fixed inset-0 z-[95] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.3, ease: CINEMA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#F5F5F0] dark:bg-[#141414] text-[#101010] dark:text-[#F5F5F0] border border-[#101010]/10 dark:border-white/10 shadow-2xl max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 p-6 border-b border-[#101010]/10 dark:border-white/10">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
                  Demo Reference Chart
                </p>
                <h2 className="mt-1 font-display font-bold uppercase text-3xl leading-none">
                  Size Guide
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close size guide"
                className="w-10 h-10 flex items-center justify-center hover:bg-[#101010]/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left font-mono tabular-nums border-collapse">
                  <thead>
                    <tr className="border-b border-[#101010]/15 dark:border-white/15 text-[11px] uppercase tracking-wider text-[#858585]">
                      <th className="py-3 pr-4 font-medium">EU</th>
                      <th className="py-3 px-4 font-medium">US (Men)</th>
                      <th className="py-3 px-4 font-medium">US (Women)</th>
                      <th className="py-3 px-4 font-medium">UK</th>
                      <th className="py-3 pl-4 font-medium text-right">CM</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#101010]/10 dark:divide-white/10">
                    {SIZE_ROWS.map((row) => (
                      <tr
                        key={row.eu}
                        className="hover:bg-[#ECECE6] dark:hover:bg-white/[0.04] transition-colors"
                      >
                        <td className="py-2.5 pr-4 font-medium">{row.eu}</td>
                        <td className="py-2.5 px-4">{row.usMen}</td>
                        <td className="py-2.5 px-4">{row.usWomen}</td>
                        <td className="py-2.5 px-4">{row.uk}</td>
                        <td className="py-2.5 pl-4 text-right">{row.cm.toFixed(1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-5 text-xs text-[#6E6E6E] dark:text-[#9A9A9A] leading-relaxed">
                This table is a demo sizing reference. For wider feet or performance thick socks, consider going up half a size.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

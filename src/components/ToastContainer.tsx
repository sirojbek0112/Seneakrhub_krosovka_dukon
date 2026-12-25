import { AnimatePresence, motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { CINEMA_EASE } from '../animations/variants';

export function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  return (
    <div
      className="fixed bottom-6 right-6 z-[90] flex flex-col gap-3 max-w-sm w-[calc(100vw-3rem)] pointer-events-none"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.28, ease: CINEMA_EASE }}
            className="pointer-events-auto flex items-start justify-between gap-4 px-4 py-3.5 border border-[#101010]/10 dark:border-white/15 bg-[#FFFFFF] dark:bg-[#191919] text-[#101010] dark:text-[#F5F5F0] shadow-xl"
          >
            <div className="flex items-start gap-3">
              <div
                className={`mt-0.5 w-5 h-5 flex items-center justify-center shrink-0 ${
                  toast.tone === 'error'
                    ? 'bg-red-600 text-white'
                    : 'bg-[#D6FF35] text-[#101010]'
                }`}
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-snug">{toast.title}</p>
                {toast.description && (
                  <p className="text-xs text-[#606060] dark:text-[#9A9A9A] mt-0.5 leading-relaxed">
                    {toast.description}
                  </p>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-[#858585] hover:text-[#101010] dark:hover:text-[#F5F5F0] p-1 shrink-0 cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

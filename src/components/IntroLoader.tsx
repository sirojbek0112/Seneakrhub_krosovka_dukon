import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { readStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';
import { CINEMA_EASE } from '../animations/variants';

export function IntroLoader({ onComplete }: { onComplete: () => void }) {
  const prefersReduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !readStorage<boolean>(STORAGE_KEYS.INTRO_SEEN, false);
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }

    if (prefersReduced) {
      writeStorage(STORAGE_KEYS.INTRO_SEEN, true);
      setVisible(false);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          writeStorage(STORAGE_KEYS.INTRO_SEEN, true);
          setVisible(false);
          onComplete();
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible, prefersReduced, onComplete]);

  const handleSkip = () => {
    writeStorage(STORAGE_KEYS.INTRO_SEEN, true);
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.96 }}
          transition={{ duration: 0.65, ease: CINEMA_EASE }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#101010] text-[#F5F5F0]"
          aria-label="Loading SneakerHub"
        >
          <div className="w-full max-w-sm px-8 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: CINEMA_EASE }}
              className="font-display font-bold text-5xl sm:text-6xl tracking-[0.08em] uppercase mb-8"
            >
              Sneaker<span className="text-[#D6FF35]">Hub</span>
            </motion.div>

            <div className="w-full h-[2px] bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#D6FF35] transition-transform duration-75 origin-left"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>

            <div className="w-full flex items-center justify-between mt-3 text-xs font-mono text-[#858585] tabular-nums">
              <span>Loading collection</span>
              <span>{progress}%</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-8 text-xs tracking-[0.12em] uppercase text-[#858585] hover:text-[#F5F5F0] transition-colors cursor-pointer px-4 py-2"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

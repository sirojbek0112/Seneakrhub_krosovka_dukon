import type { Variants } from 'framer-motion';

export const CINEMA_EASE = [0.16, 1, 0.3, 1] as const;

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: CINEMA_EASE },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

export const pageTransitionVariant: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: CINEMA_EASE },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.22, ease: CINEMA_EASE },
  },
};

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

export function CustomCursor() {
  const prefersReduced = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const finePointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    if (!finePointer.matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target as HTMLElement | null;
      setHovering(Boolean(target?.closest('a, button, [role="button"], input, select, textarea')));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[120] pointer-events-none rounded-full border border-[#D6FF35] mix-blend-difference hidden lg:block"
      animate={{
        x: pos.x - (hovering ? 22 : 10),
        y: pos.y - (hovering ? 22 : 10),
        width: hovering ? 44 : 20,
        height: hovering ? 44 : 20,
        opacity: visible ? 0.9 : 0,
      }}
      transition={{ type: 'spring', stiffness: 450, damping: 32, mass: 0.4 }}
    />
  );
}

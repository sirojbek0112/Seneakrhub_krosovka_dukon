import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';
import { X, ArrowUpRight } from 'lucide-react';
import { BrandWordmark } from './BrandWordmark';
import { CINEMA_EASE } from '../animations/variants';

const PRIMARY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Discover', to: '/discover' },
  { label: 'Collections', to: '/collections' },
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Special Deals', to: '/deals' },
  { label: 'Sneaker Finder', to: '/finder' },
  { label: 'About', to: '/about' },
];

const UTILITY_LINKS = [
  { label: 'Compare', to: '/compare' },
  { label: 'Drop Alerts', to: '/drops' },
  { label: 'Track Order', to: '/tracking' },
  { label: 'Profile', to: '/profile' },
];

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    if (open) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm lg:hidden"
          />

          <motion.aside
            key="mobile-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: CINEMA_EASE }}
            aria-label="Mobile Navigation"
            className="fixed top-0 right-0 bottom-0 z-[80] w-full max-w-sm bg-[#F5F5F0] dark:bg-[#101010] text-[#101010] dark:text-[#F5F5F0] border-l border-[#101010]/10 dark:border-white/10 flex flex-col justify-between p-6 overflow-y-auto lg:hidden"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#101010]/10 dark:border-white/10">
                <Link to="/" onClick={onClose} className="text-2xl">
                  <BrandWordmark />
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close menu"
                  className="w-11 h-11 flex items-center justify-center hover:bg-[#101010]/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-1">
                {PRIMARY_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-2.5 border-b border-[#101010]/10 dark:border-white/10 font-display text-2xl uppercase tracking-wide transition-colors ${
                        isActive
                          ? 'text-[#101010] dark:text-[#D6FF35]'
                          : 'text-[#5A5A5A] dark:text-[#F5F5F0] hover:text-[#101010] dark:hover:text-[#D6FF35]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-60" />
                  </NavLink>
                ))}
              </nav>

              <div className="mt-5 grid grid-cols-2 gap-2 text-xs font-medium">
                {UTILITY_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className="py-2.5 px-3 border border-[#101010]/15 dark:border-white/15 hover:border-[#101010] dark:hover:border-[#D6FF35] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-6 mt-6 border-t border-[#101010]/10 dark:border-white/10">
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/wishlist"
                  onClick={onClose}
                  className="py-3 px-4 text-center text-xs font-semibold uppercase tracking-[0.08em] border border-[#101010]/20 dark:border-white/20"
                >
                  Wishlist
                </Link>
                <Link
                  to="/cart"
                  onClick={onClose}
                  className="py-3 px-4 text-center text-xs font-semibold uppercase tracking-[0.08em] bg-[#101010] text-[#F5F5F0] dark:bg-[#D6FF35] dark:text-[#101010]"
                >
                  Cart
                </Link>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

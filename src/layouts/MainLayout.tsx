import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { MobileMenu } from '../components/MobileMenu';
import { SearchOverlay } from '../components/SearchOverlay';
import { Footer } from '../components/Footer';
import { ToastContainer } from '../components/ToastContainer';
import { QuickViewModal } from '../components/QuickViewModal';
import { CompareBar } from '../components/CompareBar';
import { BackToTop } from '../components/BackToTop';
import { CustomCursor } from '../components/CustomCursor';
import { pageTransitionVariant } from '../animations/variants';

export function MainLayout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F0] dark:bg-[#101010] text-[#101010] dark:text-[#F5F5F0]">
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={pageTransitionVariant}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <QuickViewModal />
      <CompareBar />
      <BackToTop />
      <CustomCursor />
      <ToastContainer />
    </div>
  );
}

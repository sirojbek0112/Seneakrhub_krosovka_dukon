import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { BrandWordmark } from './BrandWordmark';
import { useToast } from '../context/ToastContext';
import { readStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';
import { CINEMA_EASE } from '../animations/variants';

export function Footer() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [subscribers, setSubscribers] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.NEWSLETTER_LIST, [])
  );
  const [lastAdded, setLastAdded] = useState<string>('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (subscribers.includes(cleaned)) {
      setError('This email is already subscribed to Drop Dispatches.');
      return;
    }
    setError('');
    const next = [cleaned, ...subscribers];
    setSubscribers(next);
    setLastAdded(cleaned);
    writeStorage(STORAGE_KEYS.NEWSLETTER_LIST, next);
    writeStorage(STORAGE_KEYS.NEWSLETTER, cleaned);
    setEmail('');
    showToast({
      title: 'Newsletter confirmed',
      description: `You are subscribed to seasonal drops with ${cleaned}.`,
      tone: 'lime',
    });
  };

  return (
    <footer className="border-t border-[#101010]/10 dark:border-white/10 bg-[#ECECE6] dark:bg-[#0D0D0D] text-[#101010] dark:text-[#F5F5F0]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block text-3xl">
              <BrandWordmark />
            </Link>
            <p className="mt-4 text-sm text-[#5A5A5A] dark:text-[#9A9A9A] max-w-sm leading-relaxed">
              Curated performance and architectural footwear designed for movement, identity, and everyday precision.
            </p>
            <div className="mt-8 max-w-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] mb-3">
                Drop Dispatches
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="flex items-center border-b border-[#101010]/30 dark:border-white/30 focus-within:border-[#101010] dark:focus-within:border-[#D6FF35] transition-colors">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Email address"
                    aria-label="Newsletter email address"
                    className="w-full py-3 bg-transparent text-sm placeholder:text-[#858585] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="p-2 text-[#101010] dark:text-[#F5F5F0] hover:text-[#101010] dark:hover:text-[#D6FF35] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {error && (
                  <p className="mt-2 text-xs text-red-600 dark:text-red-400">{error}</p>
                )}
              </form>

              <AnimatePresence>
                {lastAdded && !error && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: CINEMA_EASE }}
                    className="mt-3 flex items-center gap-2 text-xs text-[#101010] dark:text-[#D6FF35]"
                  >
                    <span className="w-4 h-4 bg-[#D6FF35] text-[#101010] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" strokeWidth={2.5} />
                    </span>
                    <span className="truncate">Subscribed: {lastAdded}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/discover" className="hover:underline underline-offset-4">Discover</Link></li>
              <li><Link to="/collections" className="hover:underline underline-offset-4">Collections</Link></li>
              <li><Link to="/new-arrivals" className="hover:underline underline-offset-4">New Arrivals</Link></li>
              <li><Link to="/deals" className="hover:underline underline-offset-4">Special Deals</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-4">
              Tools
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/finder" className="hover:underline underline-offset-4">Sneaker Finder</Link></li>
              <li><Link to="/compare" className="hover:underline underline-offset-4">Compare Pairs</Link></li>
              <li><Link to="/drops" className="hover:underline underline-offset-4">Drop Alerts</Link></li>
              <li><Link to="/tracking" className="hover:underline underline-offset-4">Order Tracking</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-4">
              Account
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/profile" className="hover:underline underline-offset-4">Profile</Link></li>
              <li><Link to="/wishlist" className="hover:underline underline-offset-4">Wishlist</Link></li>
              <li><Link to="/cart" className="hover:underline underline-offset-4">Shopping Cart</Link></li>
              <li><Link to="/checkout" className="hover:underline underline-offset-4">Demo Checkout</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-4">
              About
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:underline underline-offset-4">Brand Story</Link></li>
              <li><Link to="/about#mission" className="hover:underline underline-offset-4">Our Mission</Link></li>
              <li><Link to="/about#culture" className="hover:underline underline-offset-4">Sneaker Culture</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#101010]/10 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6E6E6E] dark:text-[#858585]">
          <p>© {new Date().getFullYear()} SneakerHub. All rights reserved.</p>
          <p>Frontend showcase · Demo catalog & local storage persistence</p>
        </div>
      </div>
    </footer>
  );
}

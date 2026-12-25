import { NavLink, Link } from 'react-router-dom';
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useScrollCompact } from '../hooks/useScrollCompact';
import { BrandWordmark } from './BrandWordmark';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Discover', to: '/discover' },
  { label: 'Collections', to: '/collections' },
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'About', to: '/about' },
];

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenMenu: () => void;
}

export function Navbar({ onOpenSearch, onOpenMenu }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { itemCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const compact = useScrollCompact(40);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        compact
          ? 'bg-[#F5F5F0]/90 dark:bg-[#101010]/90 backdrop-blur-md border-b border-[#101010]/10 dark:border-white/10 py-3'
          : 'bg-[#F5F5F0] dark:bg-[#101010] border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-8">
        <Link
          to="/"
          aria-label="SneakerHub Home"
          className="text-2xl sm:text-[26px] leading-none text-[#101010] dark:text-[#F5F5F0] whitespace-nowrap shrink-0"
        >
          <BrandWordmark />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#101010] dark:text-[#F5F5F0]'
                    : 'text-[#5A5A5A] dark:text-[#9A9A9A] hover:text-[#101010] dark:hover:text-[#F5F5F0]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#D6FF35] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open search"
            className="w-10 h-10 flex items-center justify-center text-[#101010] dark:text-[#F5F5F0] hover:bg-[#101010]/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlistCount} items)`}
            className="relative w-10 h-10 flex items-center justify-center text-[#101010] dark:text-[#F5F5F0] hover:bg-[#101010]/5 dark:hover:bg-white/10 transition-colors"
          >
            <Heart className="w-[18px] h-[18px]" strokeWidth={1.75} />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 flex items-center justify-center text-[10px] font-mono font-medium tabular-nums bg-[#D6FF35] text-[#101010]">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            aria-label={`Shopping Cart (${itemCount} items)`}
            className="relative w-10 h-10 flex items-center justify-center text-[#101010] dark:text-[#F5F5F0] hover:bg-[#101010]/5 dark:hover:bg-white/10 transition-colors"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} />
            {itemCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 flex items-center justify-center text-[10px] font-mono font-medium tabular-nums bg-[#D6FF35] text-[#101010]">
                {itemCount}
              </span>
            )}
          </Link>

          <Link
            to="/profile"
            aria-label="Personal profile"
            className="hidden sm:flex w-10 h-10 items-center justify-center text-[#101010] dark:text-[#F5F5F0] hover:bg-[#101010]/5 dark:hover:bg-white/10 transition-colors"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="w-10 h-10 flex items-center justify-center text-[#101010] dark:text-[#F5F5F0] hover:bg-[#101010]/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-[18px] h-[18px]" strokeWidth={1.75} />
            ) : (
              <Moon className="w-[18px] h-[18px]" strokeWidth={1.75} />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            className="lg:hidden w-10 h-10 flex items-center justify-center text-[#101010] dark:text-[#F5F5F0] hover:bg-[#101010]/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </header>
  );
}

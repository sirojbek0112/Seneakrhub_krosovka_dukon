import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { useWishlist } from '../context/WishlistContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { ALL_SIZES, PRODUCTS, Product } from '../data/products';
import { formatPrice } from '../utils/format';
import { readStorage, STORAGE_KEYS } from '../utils/storage';
import { Breadcrumb } from '../components/Breadcrumb';
import { ProductCard } from '../components/ProductCard';

type ProfileTab = 'wishlist' | 'orders' | 'recent' | 'settings';

interface StoredOrder {
  orderNumber: string;
  date: string;
  total: number;
  itemCount: number;
  city: string;
}

const AVATAR_SWATCHES = ['#D6FF35', '#F5F5F0', '#858585', '#1F1F1F'];

export function ProfilePage() {
  const { profile, updateProfile, alertBrands } = useProfile();
  const { ids: wishlistIds } = useWishlist();
  const { ids: recentIds, clearHistory } = useRecentlyViewed();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();

  const [tab, setTab] = useState<ProfileTab>('wishlist');
  const [nameInput, setNameInput] = useState(profile.name);
  const [emailInput, setEmailInput] = useState(profile.email);

  const initials = useMemo(() => {
    return profile.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');
  }, [profile.name]);

  const wishlistProducts = useMemo(
    () =>
      wishlistIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [wishlistIds]
  );

  const recentProducts = useMemo(
    () =>
      recentIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [recentIds]
  );

  const orders = useMemo(
    () => readStorage<StoredOrder[]>(STORAGE_KEYS.ORDERS, []),
    []
  );

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: nameInput.trim() || 'Sneaker Enthusiast',
      email: emailInput.trim() || profile.email,
    });
    showToast({
      title: 'Profile updated',
      description: 'Saved locally in your browser.',
      tone: 'lime',
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Profile' }]} />

      <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-6 pb-10 border-b border-[#101010]/10 dark:border-white/10">
        <div
          className="w-20 h-20 flex items-center justify-center font-display font-bold text-3xl text-[#101010] border border-[#101010]/15 dark:border-white/15 shrink-0"
          style={{
            backgroundColor: profile.initialsColor,
            color: profile.initialsColor === '#1F1F1F' ? '#F5F5F0' : '#101010',
          }}
        >
          {initials || 'SH'}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
            Demo Profile · LocalStorage
          </p>
          <h1 className="mt-1 font-display font-bold uppercase text-4xl sm:text-5xl leading-none truncate">
            {profile.name}
          </h1>
          <p className="mt-2 text-sm text-[#858585] font-mono">
            {profile.email} · Preferred US {profile.preferredSize} · {alertBrands.length} alert brands
          </p>
        </div>
      </div>

      <div
        className="mt-6 flex items-center gap-6 border-b border-[#101010]/10 dark:border-white/10 overflow-x-auto"
        role="tablist"
      >
        {(
          [
            { id: 'wishlist', label: `Wishlist (${wishlistProducts.length})` },
            { id: 'orders', label: `Order History (${orders.length})` },
            { id: 'recent', label: `Recently Viewed (${recentProducts.length})` },
            { id: 'settings', label: 'Settings' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`relative pb-3.5 text-xs font-semibold uppercase tracking-[0.1em] whitespace-nowrap cursor-pointer ${
              tab === item.id
                ? 'text-[#101010] dark:text-[#F5F5F0]'
                : 'text-[#858585] hover:text-[#101010] dark:hover:text-[#F5F5F0]'
            }`}
          >
            {item.label}
            {tab === item.id && (
              <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#D6FF35]" />
            )}
          </button>
        ))}
      </div>

      <div className="mt-10">
        {tab === 'wishlist' && (
          wishlistProducts.length === 0 ? (
            <p className="text-sm text-[#858585]">
              No saved items yet.{' '}
              <Link to="/discover" className="underline underline-offset-4">
                Browse sneakers
              </Link>
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )
        )}

        {tab === 'orders' && (
          <div className="max-w-3xl">
            <p className="text-xs text-[#858585] mb-6">
              Demo order receipts placed via Checkout are listed below.{' '}
              <Link to="/tracking" className="underline underline-offset-4">
                Open demo order tracking
              </Link>
            </p>
            {orders.length === 0 ? (
              <p className="text-sm text-[#858585]">No demo orders yet.</p>
            ) : (
              <div className="divide-y divide-[#101010]/10 dark:divide-white/10">
                {orders.map((order) => (
                  <div
                    key={order.orderNumber}
                    className="py-5 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-mono text-sm font-medium">#{order.orderNumber}</p>
                      <p className="text-xs text-[#858585] mt-0.5">
                        {order.date} · {order.city} · {order.itemCount} items
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-sm tabular-nums">
                        {formatPrice(order.total)}
                      </span>
                      <Link
                        to={`/tracking?order=${order.orderNumber}`}
                        className="text-xs underline underline-offset-4"
                      >
                        Track (Demo)
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'recent' && (
          <div>
            {recentProducts.length === 0 ? (
              <p className="text-sm text-[#858585]">
                Open any sneaker detail page to build your viewing history.
              </p>
            ) : (
              <>
                <div className="flex justify-end mb-6">
                  <button
                    type="button"
                    onClick={clearHistory}
                    className="text-xs underline underline-offset-4 text-[#858585] hover:text-[#101010] dark:hover:text-[#D6FF35] cursor-pointer"
                  >
                    Clear history
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recentProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {tab === 'settings' && (
          <form onSubmit={handleSaveProfile} className="max-w-lg space-y-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-2">
                Avatar Color
              </label>
              <div className="flex items-center gap-3">
                {AVATAR_SWATCHES.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => updateProfile({ initialsColor: hex })}
                    aria-label={`Set avatar accent ${hex}`}
                    className={`w-9 h-9 border-2 cursor-pointer ${
                      profile.initialsColor === hex
                        ? 'border-[#101010] dark:border-[#D6FF35]'
                        : 'border-black/15 dark:border-white/15'
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-2">
                Display Name
              </label>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full px-4 py-3 text-sm bg-[#ECECE6] dark:bg-[#171717] border border-[#101010]/15 dark:border-white/15 focus:outline-none focus:border-[#101010] dark:focus:border-[#D6FF35]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-2">
                Demo Email
              </label>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full px-4 py-3 text-sm bg-[#ECECE6] dark:bg-[#171717] border border-[#101010]/15 dark:border-white/15 focus:outline-none focus:border-[#101010] dark:focus:border-[#D6FF35]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-2">
                Preferred Size (US)
              </label>
              <select
                value={profile.preferredSize}
                onChange={(e) => updateProfile({ preferredSize: Number(e.target.value) })}
                className="w-full px-4 py-3 text-sm bg-[#ECECE6] dark:bg-[#171717] border border-[#101010]/15 dark:border-white/15"
              >
                {ALL_SIZES.map((s) => (
                  <option key={s} value={s}>US {s}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between py-3 border-y border-[#101010]/10 dark:border-white/10">
              <span className="text-sm font-medium">Theme Mode ({theme})</span>
              <button
                type="button"
                onClick={toggleTheme}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] border border-[#101010]/20 dark:border-white/20 cursor-pointer"
              >
                Toggle
              </button>
            </div>

            <button
              type="submit"
              className="px-7 py-3.5 bg-[#D6FF35] text-[#101010] text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#C4EE22] transition-colors cursor-pointer"
            >
              Save Profile
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

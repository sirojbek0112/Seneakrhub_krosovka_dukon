import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/format';
import { readStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';

interface DemoOrder {
  orderNumber: string;
  date: string;
  fullName: string;
  email: string;
  city: string;
  address: string;
  total: number;
  itemCount: number;
}

export function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { showToast } = useToast();

  const shipping = items.length === 0 || subtotal >= 250 ? 0 : 18;
  const total = subtotal + shipping;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<DemoOrder | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!fullName.trim() || !email.trim() || !address.trim() || !city.trim()) {
      setError('Please complete all required delivery fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');

    const order: DemoOrder = {
      orderNumber: `SH-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      fullName: fullName.trim(),
      email: email.trim(),
      city: city.trim(),
      address: address.trim(),
      total,
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    };

    const history = readStorage<DemoOrder[]>(STORAGE_KEYS.ORDERS, []);
    writeStorage(STORAGE_KEYS.ORDERS, [order, ...history]);
    setConfirmedOrder(order);
    clearCart();
    showToast({
      title: 'Demo order placed',
      description: `Confirmation ${order.orderNumber}`,
      tone: 'lime',
    });
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-5 sm:px-8 py-20 lg:py-28 text-center">
        <CheckCircle2 className="w-12 h-12 mx-auto text-[#101010] dark:text-[#D6FF35]" strokeWidth={1.5} />
        <p className="mt-5 text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
          Demo Order Confirmed
        </p>
        <h1 className="mt-2 font-display font-bold uppercase text-5xl sm:text-6xl leading-[0.94]">
          Order #{confirmedOrder.orderNumber}
        </h1>
        <p className="mt-4 text-sm text-[#5A5A5A] dark:text-[#A8A8A8] leading-relaxed">
          Thank you, {confirmedOrder.fullName}. This is a frontend demo receipt stored locally in your browser — no charge was made.
        </p>

        <dl className="mt-10 p-6 bg-[#ECECE6] dark:bg-[#171717] text-left text-sm space-y-3">
          <div className="flex justify-between">
            <dt className="text-[#858585]">Date</dt>
            <dd>{confirmedOrder.date}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#858585]">Email</dt>
            <dd className="font-mono text-xs">{confirmedOrder.email}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#858585]">Destination</dt>
            <dd>{confirmedOrder.address}, {confirmedOrder.city}</dd>
          </div>
          <div className="flex justify-between pt-3 border-t border-[#101010]/10 dark:border-white/10 font-semibold">
            <dt>Demo Total ({confirmedOrder.itemCount} items)</dt>
            <dd className="font-mono tabular-nums">{formatPrice(confirmedOrder.total)}</dd>
          </div>
        </dl>

        <Link
          to="/"
          className="mt-10 inline-block px-8 py-4 text-xs font-bold uppercase tracking-[0.12em] bg-[#101010] text-[#F5F5F0] dark:bg-[#D6FF35] dark:text-[#101010]"
        >
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
      <Link
        to="/cart"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#858585] hover:text-[#101010] dark:hover:text-[#D6FF35] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Cart</span>
      </Link>

      <div className="mt-6 pb-8 border-b border-[#101010]/10 dark:border-white/10">
        <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
          Preview Order Flow
        </p>
        <h1 className="mt-2 font-display font-bold uppercase text-5xl sm:text-6xl leading-[0.94]">
          Demo Checkout
        </h1>
        <p className="mt-3 text-sm text-[#5A5A5A] dark:text-[#A8A8A8] max-w-xl">
          This checkout simulates order confirmation locally. Do not enter real payment card details — payment collection is intentionally disabled.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-base text-[#858585]">Your cart has no items to check out.</p>
          <Link
            to="/discover"
            className="mt-6 inline-block px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] bg-[#101010] text-[#F5F5F0] dark:bg-[#D6FF35] dark:text-[#101010]"
          >
            Discover Sneakers
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6" noValidate>
            <h2 className="font-display text-2xl uppercase tracking-wide">
              Shipping Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-[#ECECE6] dark:bg-[#171717] border border-[#101010]/15 dark:border-white/15 focus:border-[#101010] dark:focus:border-[#D6FF35] focus:outline-none"
                  placeholder="Alex Morgan"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-[#ECECE6] dark:bg-[#171717] border border-[#101010]/15 dark:border-white/15 focus:border-[#101010] dark:focus:border-[#D6FF35] focus:outline-none"
                  placeholder="alex@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-2">
                Phone
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 text-sm bg-[#ECECE6] dark:bg-[#171717] border border-[#101010]/15 dark:border-white/15 focus:border-[#101010] dark:focus:border-[#D6FF35] focus:outline-none"
                placeholder="+1 (555) 010-2040"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-2">
                Street Address *
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-4 py-3 text-sm bg-[#ECECE6] dark:bg-[#171717] border border-[#101010]/15 dark:border-white/15 focus:border-[#101010] dark:focus:border-[#D6FF35] focus:outline-none"
                placeholder="420 Mercer Street"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-2">
                  City *
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-[#ECECE6] dark:bg-[#171717] border border-[#101010]/15 dark:border-white/15 focus:border-[#101010] dark:focus:border-[#D6FF35] focus:outline-none"
                  placeholder="New York"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-2">
                  Postal Code
                </label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-[#ECECE6] dark:bg-[#171717] border border-[#101010]/15 dark:border-white/15 focus:border-[#101010] dark:focus:border-[#D6FF35] focus:outline-none"
                  placeholder="10013"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
            )}

            <button
              type="submit"
              className="w-full sm:w-auto px-10 py-4 bg-[#D6FF35] text-[#101010] text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#C4EE22] transition-colors cursor-pointer"
            >
              Complete Demo Order
            </button>
          </form>

          <aside className="lg:col-span-5 bg-[#ECECE6] dark:bg-[#171717] p-6 sm:p-8 h-fit">
            <h2 className="font-display text-2xl uppercase tracking-wide">
              Items in Order
            </h2>
            <ul className="mt-5 divide-y divide-[#101010]/10 dark:divide-white/10 text-sm">
              {items.map((item) => (
                <li key={item.key} className="py-3 flex justify-between gap-4">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-[#858585]">
                      {item.colorName} · US {item.size} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="font-mono tabular-nums shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-5 pt-5 border-t border-[#101010]/10 dark:border-white/10 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#858585]">Subtotal</dt>
                <dd className="font-mono tabular-nums">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#858585]">Shipping</dt>
                <dd className="font-mono tabular-nums">
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </dd>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#101010]/10 dark:border-white/10 font-semibold text-base">
                <dt>Total</dt>
                <dd className="font-mono tabular-nums">{formatPrice(total)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      )}
    </div>
  );
}

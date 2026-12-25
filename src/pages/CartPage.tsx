import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';
import { SmartImage } from '../components/SmartImage';

const FREE_SHIPPING_THRESHOLD = 250;

export function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  const shipping = items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 18;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
      <div className="pb-8 border-b border-[#101010]/10 dark:border-white/10">
        <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
          Bag Review
        </p>
        <h1 className="mt-2 font-display font-bold uppercase text-5xl sm:text-6xl leading-[0.94]">
          Shopping Cart
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="py-24 text-center max-w-md mx-auto">
          <ShoppingBag className="w-10 h-10 mx-auto text-[#858585]" strokeWidth={1.5} />
          <h2 className="mt-5 font-display text-3xl uppercase tracking-wide">
            Your cart is empty
          </h2>
          <p className="mt-2 text-sm text-[#858585] leading-relaxed">
            Add sneakers from the catalog to review sizes, quantities, and demo checkout.
          </p>
          <Link
            to="/discover"
            className="mt-8 inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] bg-[#101010] text-[#F5F5F0] dark:bg-[#D6FF35] dark:text-[#101010]"
          >
            <span>Browse Sneakers</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 divide-y divide-[#101010]/10 dark:divide-white/10">
            {items.map((item) => (
              <div
                key={item.key}
                className="py-6 first:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
              >
                <Link
                  to={`/product/${item.slug}`}
                  className="sm:col-span-3 aspect-[4/3] bg-[#ECECE6] dark:bg-[#171717] overflow-hidden"
                >
                  <SmartImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="sm:col-span-5">
                  <p className="text-xs text-[#858585]">
                    {item.brand} · {item.colorName}
                  </p>
                  <Link
                    to={`/product/${item.slug}`}
                    className="mt-1 block text-base font-semibold hover:underline underline-offset-4 decoration-[#D6FF35]"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-xs font-mono text-[#858585] tabular-nums">
                    Size US {item.size}
                  </p>
                </div>

                <div className="sm:col-span-4 flex items-center justify-between sm:justify-end gap-4">
                  <div className="flex items-center border border-[#101010]/20 dark:border-white/20">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      aria-label={`Decrease quantity for ${item.name}`}
                      className="w-9 h-9 flex items-center justify-center hover:bg-[#101010]/5 dark:hover:bg-white/10 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-mono tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      aria-label={`Increase quantity for ${item.name}`}
                      className="w-9 h-9 flex items-center justify-center hover:bg-[#101010]/5 dark:hover:bg-white/10 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="min-w-[68px] text-right font-mono text-sm tabular-nums font-medium">
                    {formatPrice(item.price * item.quantity)}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeItem(item.key)}
                    aria-label={`Remove ${item.name} from cart`}
                    className="p-2 text-[#858585] hover:text-red-500 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4 bg-[#ECECE6] dark:bg-[#171717] p-6 sm:p-8 lg:sticky lg:top-24">
            <h2 className="font-display text-2xl uppercase tracking-wide">
              Order Summary
            </h2>

            {remainingForFreeShipping > 0 ? (
              <p className="mt-3 text-xs text-[#5A5A5A] dark:text-[#A8A8A8]">
                Add <span className="font-mono font-medium">{formatPrice(remainingForFreeShipping)}</span> more for complimentary express shipping.
              </p>
            ) : (
              <p className="mt-3 text-xs font-medium text-[#101010] dark:text-[#D6FF35]">
                Complimentary express shipping unlocked.
              </p>
            )}

            <dl className="mt-6 space-y-3 text-sm border-t border-[#101010]/10 dark:border-white/10 pt-5">
              <div className="flex justify-between">
                <dt className="text-[#5A5A5A] dark:text-[#A8A8A8]">Subtotal</dt>
                <dd className="font-mono tabular-nums">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5A5A5A] dark:text-[#A8A8A8]">Estimated Shipping</dt>
                <dd className="font-mono tabular-nums">
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </dd>
              </div>
              <div className="pt-4 border-t border-[#101010]/10 dark:border-white/10 flex justify-between text-base font-semibold">
                <dt>Total</dt>
                <dd className="font-mono tabular-nums">{formatPrice(total)}</dd>
              </div>
            </dl>

            <Link
              to="/checkout"
              className="mt-7 w-full py-4 px-6 inline-flex items-center justify-center gap-2.5 bg-[#D6FF35] text-[#101010] text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#C4EE22] transition-colors"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <p className="mt-4 text-[11px] text-[#6E6E6E] dark:text-[#858585] text-center">
              Demo storefront · No real payment is processed.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}

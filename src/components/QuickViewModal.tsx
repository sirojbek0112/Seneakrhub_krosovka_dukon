import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  GitCompareArrows,
  Heart,
  Ruler,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useQuickView } from '../context/QuickViewContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/format';
import { SmartImage } from './SmartImage';
import { SizeGuideModal } from './SizeGuideModal';
import { CINEMA_EASE } from '../animations/variants';

export function QuickViewModal() {
  const { product, closeQuickView } = useQuickView();
  const { addItem } = useCart();
  const { hasItem, toggleItem } = useWishlist();
  const { hasItem: inCompare, toggleItem: toggleCompare } = useCompare();
  const { showToast } = useToast();

  const [colorIdx, setColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    if (product) {
      setColorIdx(0);
      setSelectedSize(product.sizes.includes(9.5) ? 9.5 : product.sizes[0]);
      setSizeGuideOpen(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product || sizeGuideOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, sizeGuideOpen, closeQuickView]);

  const activeColor = product
    ? product.colorways[colorIdx] || product.colorways[0]
    : null;
  const saved = product ? hasItem(product.id) : false;
  const compared = product ? inCompare(product.id) : false;

  const handleAddToCart = () => {
    if (!product || !activeColor || !product.inStock) return;
    const size = selectedSize ?? product.sizes[0];
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: activeColor.image,
      colorName: activeColor.name,
      size,
      quantity: 1,
    });
    showToast({
      title: 'Added to cart',
      description: `${product.name} · ${activeColor.name} · US ${size}`,
      tone: 'lime',
    });
    closeQuickView();
  };

  return (
    <>
      <AnimatePresence>
        {product && activeColor && (
          <motion.div
            key="quick-view-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeQuickView}
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view ${product.name}`}
            className="fixed inset-0 z-[88] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.32, ease: CINEMA_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#F5F5F0] dark:bg-[#141414] text-[#101010] dark:text-[#F5F5F0] border border-[#101010]/10 dark:border-white/10 shadow-2xl grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto"
            >
              <div className="md:col-span-6 relative aspect-[4/3] md:aspect-auto md:min-h-[420px] bg-[#ECECE6] dark:bg-[#1A1A1A] overflow-hidden">
                <SmartImage
                  src={activeColor.image}
                  alt={`${product.brand} ${product.name} in ${activeColor.name}`}
                  objectPosition={activeColor.objectPosition}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between relative">
                <button
                  type="button"
                  onClick={closeQuickView}
                  aria-label="Close quick view"
                  className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center hover:bg-[#101010]/5 dark:hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
                    {product.brand} · {product.category}
                  </p>
                  <h2 className="mt-2 pr-8 font-display font-bold uppercase text-3xl sm:text-4xl leading-[0.95]">
                    {product.name}
                  </h2>

                  <div className="mt-3 flex items-baseline gap-2.5 font-mono tabular-nums">
                    <span className="text-xl font-medium">{formatPrice(product.price)}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-[#858585] line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-sm text-[#5A5A5A] dark:text-[#A8A8A8] leading-relaxed">
                    {product.shortDescription}
                  </p>

                  <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858585] mb-2">
                      Colorway: <span className="text-[#101010] dark:text-[#F5F5F0] normal-case">{activeColor.name}</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.colorways.map((cw, idx) => (
                        <button
                          key={cw.name}
                          type="button"
                          onClick={() => setColorIdx(idx)}
                          className={`flex items-center gap-2 px-2.5 py-1.5 text-xs border cursor-pointer transition-colors ${
                            colorIdx === idx
                              ? 'border-[#101010] dark:border-[#D6FF35] bg-[#101010]/5 dark:bg-white/10'
                              : 'border-[#101010]/15 dark:border-white/15'
                          }`}
                        >
                          <span
                            className="w-3 h-3 border border-black/20 dark:border-white/20"
                            style={{ backgroundColor: cw.hex }}
                          />
                          <span>{cw.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858585]">
                        Size (US)
                      </span>
                      <button
                        type="button"
                        onClick={() => setSizeGuideOpen(true)}
                        className="inline-flex items-center gap-1 text-xs underline underline-offset-4 hover:text-[#101010] dark:hover:text-[#D6FF35] cursor-pointer"
                      >
                        <Ruler className="w-3.5 h-3.5" />
                        <span>Size Guide</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {product.sizes.slice(0, 10).map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`py-2 text-xs font-mono tabular-nums border cursor-pointer transition-colors ${
                            selectedSize === size
                              ? 'bg-[#101010] text-[#F5F5F0] border-[#101010] dark:bg-[#D6FF35] dark:text-[#101010] dark:border-[#D6FF35]'
                              : 'border-[#101010]/15 dark:border-white/15 hover:border-[#101010] dark:hover:border-white/50'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#101010]/10 dark:border-white/10 space-y-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      disabled={!product.inStock}
                      className={`flex-1 h-11 px-5 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                        product.inStock
                          ? 'bg-[#D6FF35] text-[#101010] hover:bg-[#C4EE22]'
                          : 'bg-[#858585]/25 text-[#858585] cursor-not-allowed'
                      }`}
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>{product.inStock ? 'Add to Cart' : 'Sold Out'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const added = toggleItem(product.id);
                        showToast({
                          title: added ? 'Saved to wishlist' : 'Removed from wishlist',
                          description: product.name,
                        });
                      }}
                      aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                      className={`w-11 h-11 flex items-center justify-center border cursor-pointer transition-colors ${
                        saved
                          ? 'bg-[#101010] text-[#D6FF35] border-[#101010] dark:bg-[#D6FF35] dark:text-[#101010] dark:border-[#D6FF35]'
                          : 'border-[#101010]/20 dark:border-white/20'
                      }`}
                    >
                      <Heart className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const res = toggleCompare(product.id);
                        if (res.limitReached) {
                          showToast({
                            title: 'Compare limit reached',
                            description: 'You can compare up to 4 sneakers at a time.',
                            tone: 'error',
                          });
                        } else {
                          showToast({
                            title: res.added ? 'Added to compare' : 'Removed from compare',
                            description: product.name,
                          });
                        }
                      }}
                      aria-label="Toggle compare"
                      className={`w-11 h-11 flex items-center justify-center border cursor-pointer transition-colors ${
                        compared
                          ? 'bg-[#101010] text-[#D6FF35] border-[#101010] dark:bg-[#D6FF35] dark:text-[#101010] dark:border-[#D6FF35]'
                          : 'border-[#101010]/20 dark:border-white/20'
                      }`}
                    >
                      <GitCompareArrows className="w-4 h-4" />
                    </button>
                  </div>

                  <Link
                    to={`/product/${product.slug}`}
                    onClick={closeQuickView}
                    className="w-full py-2 inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] hover:text-[#101010] dark:hover:text-[#D6FF35] transition-colors"
                  >
                    <span>View Full Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <SizeGuideModal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </>
  );
}

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  GitCompareArrows,
  Heart,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import { getProductBySlug, PRODUCTS, Product } from '../data/products';
import { formatPrice } from '../utils/format';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { useReviews } from '../context/ReviewsContext';
import { useToast } from '../context/ToastContext';
import { SmartImage } from '../components/SmartImage';
import { ProductZoomImage } from '../components/ProductZoomImage';
import { SizeGuideModal } from '../components/SizeGuideModal';
import { Breadcrumb } from '../components/Breadcrumb';
import { ProductCard } from '../components/ProductCard';

type DetailTab = 'description' | 'specs' | 'reviews';
type RecTab = 'also-like' | 'similar' | 'trending';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  const { addItem } = useCart();
  const { hasItem, toggleItem } = useWishlist();
  const { hasItem: inCompare, toggleItem: toggleCompare } = useCompare();
  const { ids: recentIds, trackView } = useRecentlyViewed();
  const { getProductReviews, addReview } = useReviews();
  const { showToast } = useToast();

  const [colorIndex, setColorIndex] = useState(0);
  const [activeImage, setActiveImage] = useState<string>('');
  const [activeObjPos, setActiveObjPos] = useState<string>('center center');
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState<DetailTab>('description');
  const [recTab, setRecTab] = useState<RecTab>('also-like');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  // Demo review form state
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewBody, setReviewBody] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  useEffect(() => {
    if (product) {
      trackView(product.id);
      setColorIndex(0);
      setActiveImage(product.colorways[0].image);
      setActiveObjPos(product.colorways[0].objectPosition || 'center center');
      setSelectedSize(product.sizes.includes(9.5) ? 9.5 : product.sizes[0]);
      setQuantity(1);
      setTab('description');
      setLightboxOpen(false);
    }
  }, [product, trackView]);

  const reviews = useMemo(
    () => (product ? getProductReviews(product.id, product.reviews) : []),
    [product, getProductReviews]
  );

  const avgRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  }, [reviews]);

  const starCounts = useMemo(() => {
    return [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: reviews.filter((r) => r.rating === star).length,
    }));
  }, [reviews]);

  const recommendations = useMemo(() => {
    if (!product) return { alsoLike: [], similar: [], trending: [] };
    const others = PRODUCTS.filter((p) => p.id !== product.id);
    return {
      alsoLike: others.filter((p) => p.brand !== product.brand).slice(0, 3),
      similar: others
        .filter((p) => p.category === product.category || p.brand === product.brand)
        .slice(0, 3),
      trending: [...others]
        .filter((p) => p.category === product.category)
        .sort((a, b) => b.popularity - a.popularity)
        .slice(0, 3),
    };
  }, [product]);

  const recentlyViewedProducts = useMemo(() => {
    if (!product) return [];
    return recentIds
      .filter((id) => id !== product.id)
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p))
      .slice(0, 3);
  }, [recentIds, product]);

  if (!product) {
    return (
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-28 text-center">
        <h1 className="font-display text-5xl uppercase">Sneaker Not Found</h1>
        <p className="mt-3 text-sm text-[#858585]">
          The requested product could not be located in our current catalog.
        </p>
        <Link
          to="/discover"
          className="inline-block mt-8 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] bg-[#101010] text-[#F5F5F0] dark:bg-[#D6FF35] dark:text-[#101010]"
        >
          Back to Catalog
        </Link>
      </div>
    );
  }

  const activeColor = product.colorways[colorIndex] || product.colorways[0];
  const saved = hasItem(product.id);
  const compared = inCompare(product.id);

  const handleColorSelect = (idx: number) => {
    setColorIndex(idx);
    const chosen = product.colorways[idx];
    setActiveImage(chosen.image);
    setActiveObjPos(chosen.objectPosition || 'center center');
  };

  const handleAddToCart = () => {
    if (!product.inStock) {
      showToast({
        title: 'Out of stock',
        description: 'This pair is currently awaiting restock.',
        tone: 'error',
      });
      return;
    }
    if (selectedSize === null) {
      showToast({
        title: 'Select a size',
        description: 'Please pick a US size before adding to cart.',
        tone: 'error',
      });
      return;
    }
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: activeColor.image,
      colorName: activeColor.name,
      size: selectedSize,
      quantity,
    });
    showToast({
      title: 'Added to cart',
      description: `${quantity} × ${product.name} · ${activeColor.name} · US ${selectedSize}`,
      tone: 'lime',
    });
  };

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewTitle.trim() || !reviewBody.trim()) {
      showToast({
        title: 'Complete all review fields',
        description: 'Add your name, headline, and review text.',
        tone: 'error',
      });
      return;
    }
    addReview(product.id, {
      author: reviewAuthor.trim(),
      location: 'Verified Demo Reader',
      rating: reviewRating,
      title: reviewTitle.trim(),
      body: reviewBody.trim(),
      verifiedSize: selectedSize ? `US ${selectedSize}` : 'US 9.5',
    });
    setReviewAuthor('');
    setReviewTitle('');
    setReviewBody('');
    setReviewRating(5);
    showToast({
      title: 'Demo review posted',
      description: 'Saved locally in your browser.',
      tone: 'lime',
    });
  };

  const activeRecList =
    recTab === 'also-like'
      ? recommendations.alsoLike
      : recTab === 'similar'
      ? recommendations.similar
      : recommendations.trending.length > 0
      ? recommendations.trending
      : recommendations.similar;

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-14 pb-28 lg:pb-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: 'Discover', to: '/discover' },
            { label: product.brand, to: `/collections/${product.brand.toLowerCase().replace(/\s+/g, '-')}` },
            { label: product.name },
          ]}
        />
        <span className="font-mono text-xs text-[#858585]">{product.sku}</span>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Gallery with Hover/Touch Zoom */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <ProductZoomImage
            src={activeImage || activeColor.image}
            alt={`${product.brand} ${product.name} in ${activeColor.name}`}
            objectPosition={activeObjPos}
            onOpenLightbox={() => setLightboxOpen(true)}
          />

          <div className="grid grid-cols-4 gap-3">
            {product.gallery.map((media) => {
              const selected = activeImage === media.url;
              return (
                <button
                  key={media.label}
                  type="button"
                  onClick={() => {
                    setActiveImage(media.url);
                    setActiveObjPos(media.objectPosition || 'center center');
                  }}
                  aria-label={`Show ${media.label}`}
                  className={`aspect-[4/3] overflow-hidden bg-[#ECECE6] dark:bg-[#171717] border-2 transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#101010] dark:border-[#D6FF35]'
                      : 'border-transparent hover:border-[#858585]/60'
                  }`}
                >
                  <SmartImage
                    src={media.url}
                    alt={media.label}
                    objectPosition={media.objectPosition}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
            {product.brand} · {product.category} · {product.gender}
          </p>

          <h1 className="mt-2 font-display font-bold uppercase text-4xl sm:text-5xl leading-[0.95]">
            {product.name}
          </h1>

          <div className="mt-4 flex items-baseline gap-3 font-mono tabular-nums">
            <span className="text-2xl font-medium">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-sm text-[#858585] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span
              className={`ml-auto text-xs font-sans font-medium ${
                product.inStock
                  ? 'text-[#101010] dark:text-[#D6FF35]'
                  : 'text-red-600 dark:text-red-400'
              }`}
            >
              {product.inStock
                ? product.stockCount <= 6
                  ? `Low stock · ${product.stockCount} left`
                  : 'In stock'
                : 'Currently sold out'}
            </span>
          </div>

          <p className="mt-5 text-sm text-[#5A5A5A] dark:text-[#A8A8A8] leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Color Selection */}
          <div className="mt-7 pt-6 border-t border-[#101010]/10 dark:border-white/10">
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="font-semibold uppercase tracking-[0.08em] text-[#858585]">
                Colorway
              </span>
              <span className="font-medium">{activeColor.name}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {product.colorways.map((cw, idx) => (
                <button
                  key={cw.name}
                  type="button"
                  onClick={() => handleColorSelect(idx)}
                  aria-label={`Select color ${cw.name}`}
                  className={`flex items-center gap-2 px-3 py-2 text-xs border transition-colors cursor-pointer ${
                    colorIndex === idx
                      ? 'border-[#101010] dark:border-[#D6FF35] bg-[#101010]/5 dark:bg-white/5 font-semibold'
                      : 'border-[#101010]/15 dark:border-white/15 hover:border-[#101010]/50 dark:hover:border-white/50'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 border border-black/25 dark:border-white/25"
                    style={{ backgroundColor: cw.hex }}
                  />
                  <span>{cw.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection + Size Guide */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="font-semibold uppercase tracking-[0.08em] text-[#858585]">
                Select Size (US)
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-[#101010] dark:hover:text-[#D6FF35] cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>Size Guide</span>
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`py-2.5 text-xs font-mono tabular-nums border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#101010] text-[#F5F5F0] border-[#101010] dark:bg-[#D6FF35] dark:text-[#101010] dark:border-[#D6FF35]'
                        : 'border-[#101010]/15 dark:border-white/15 hover:border-[#101010] dark:hover:border-white/60'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="mt-7 flex items-center gap-2.5">
            <div className="flex items-center border border-[#101010]/20 dark:border-white/20">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-9 h-12 flex items-center justify-center hover:bg-[#101010]/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-9 text-center font-mono text-sm tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="w-9 h-12 flex items-center justify-center hover:bg-[#101010]/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`flex-1 h-12 px-5 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                product.inStock
                  ? 'bg-[#D6FF35] text-[#101010] hover:bg-[#C4EE22]'
                  : 'bg-[#858585]/30 text-[#858585] cursor-not-allowed'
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
                  description: `${product.brand} ${product.name}`,
                });
              }}
              aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`w-12 h-12 flex items-center justify-center border transition-colors cursor-pointer shrink-0 ${
                saved
                  ? 'border-[#101010] bg-[#101010] text-[#D6FF35] dark:border-[#D6FF35] dark:bg-[#D6FF35] dark:text-[#101010]'
                  : 'border-[#101010]/20 dark:border-white/20 hover:border-[#101010] dark:hover:border-[#D6FF35]'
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
                    description: 'Maximum 4 sneakers can be compared.',
                    tone: 'error',
                  });
                } else {
                  showToast({
                    title: res.added ? 'Added to compare' : 'Removed from compare',
                    description: product.name,
                  });
                }
              }}
              aria-label={compared ? 'Remove from compare' : 'Add to compare'}
              title="Compare sneaker"
              className={`w-12 h-12 flex items-center justify-center border transition-colors cursor-pointer shrink-0 ${
                compared
                  ? 'border-[#101010] bg-[#101010] text-[#D6FF35] dark:border-[#D6FF35] dark:bg-[#D6FF35] dark:text-[#101010]'
                  : 'border-[#101010]/20 dark:border-white/20 hover:border-[#101010] dark:hover:border-[#D6FF35]'
              }`}
            >
              <GitCompareArrows className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Lower Details Tabs */}
      <div className="mt-16 lg:mt-24 pt-10 border-t border-[#101010]/10 dark:border-white/10">
        <div
          className="flex items-center gap-8 border-b border-[#101010]/10 dark:border-white/10 overflow-x-auto"
          role="tablist"
        >
          {(
            [
              { id: 'description', label: 'Description' },
              { id: 'specs', label: 'Specifications' },
              { id: 'reviews', label: `Reviews (${reviews.length})` },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`relative pb-4 text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap cursor-pointer transition-colors ${
                  active
                    ? 'text-[#101010] dark:text-[#F5F5F0]'
                    : 'text-[#858585] hover:text-[#101010] dark:hover:text-[#F5F5F0]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#D6FF35]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-8">
          {tab === 'description' && (
            <p className="max-w-3xl text-base text-[#3A3A3A] dark:text-[#CFCFC9] leading-relaxed">
              {product.description}
            </p>
          )}

          {tab === 'specs' && (
            <dl className="max-w-3xl divide-y divide-[#101010]/10 dark:divide-white/10">
              {product.specs.map((spec) => (
                <div key={spec.label} className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
                  <dt className="text-[#858585]">{spec.label}</dt>
                  <dd className="sm:col-span-2 font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {tab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-7">
                {reviews.length > 0 && (
                  <div className="pb-8 mb-8 border-b border-[#101010]/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    <div className="sm:col-span-4">
                      <p className="font-display font-bold text-6xl leading-none tabular-nums">
                        {avgRating.toFixed(1)}
                      </p>
                      <p className="mt-2 text-xs text-[#858585] tabular-nums">
                        Based on {reviews.length} demo review{reviews.length === 1 ? '' : 's'}
                      </p>
                    </div>
                    <div className="sm:col-span-8 space-y-2">
                      {starCounts.map(({ star, count }) => {
                        const pct = reviews.length ? (count / reviews.length) * 100 : 0;
                        return (
                          <div key={star} className="flex items-center gap-3 text-xs font-mono tabular-nums">
                            <span className="w-8">{star}★</span>
                            <div className="flex-1 h-1.5 bg-[#101010]/10 dark:bg-white/10">
                              <div
                                className="h-full bg-[#D6FF35]"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="w-6 text-right text-[#858585]">{count}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {reviews.length === 0 ? (
                  <p className="text-sm text-[#858585]">
                    No reviews yet for this release. Be the first to add a demo review.
                  </p>
                ) : (
                  <div className="divide-y divide-[#101010]/10 dark:divide-white/10">
                    {reviews.map((review) => (
                      <article key={review.id} className="py-6 first:pt-0">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <p className="text-sm font-semibold">{review.title}</p>
                            <p className="text-xs text-[#858585] mt-0.5">
                              {review.author} · {review.location} · {review.verifiedSize} · {review.date}
                            </p>
                          </div>
                          <div className="flex items-center gap-0.5 shrink-0">
                            {Array.from({ length: review.rating }).map((_, i) => (
                              <Star
                                key={i}
                                className="w-3.5 h-3.5 fill-[#D6FF35] text-[#101010] dark:text-[#D6FF35]"
                              />
                            ))}
                          </div>
                        </div>
                        <p className="mt-3 text-sm text-[#4A4A4A] dark:text-[#B5B5B0] leading-relaxed">
                          {review.body}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </div>

              {/* Add Demo Review Form */}
              <form
                onSubmit={handleReviewSubmit}
                className="lg:col-span-5 bg-[#ECECE6] dark:bg-[#171717] p-6 sm:p-8 h-fit space-y-4"
              >
                <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#858585]">
                  Write a Demo Review
                </p>
                <h3 className="font-display text-2xl uppercase">Share Your Take</h3>

                <div className="flex items-center gap-1.5 pt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= reviewRating
                            ? 'fill-[#D6FF35] text-[#101010] dark:text-[#D6FF35]'
                            : 'text-[#858585]'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={reviewAuthor}
                  onChange={(e) => setReviewAuthor(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F0] dark:bg-[#101010] border border-[#101010]/15 dark:border-white/15 focus:outline-none focus:border-[#101010] dark:focus:border-[#D6FF35]"
                />
                <input
                  type="text"
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="Review headline"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F0] dark:bg-[#101010] border border-[#101010]/15 dark:border-white/15 focus:outline-none focus:border-[#101010] dark:focus:border-[#D6FF35]"
                />
                <textarea
                  rows={3}
                  value={reviewBody}
                  onChange={(e) => setReviewBody(e.target.value)}
                  placeholder="Share fit, comfort, or styling impressions..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F5F0] dark:bg-[#101010] border border-[#101010]/15 dark:border-white/15 focus:outline-none focus:border-[#101010] dark:focus:border-[#D6FF35] resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-[#D6FF35] text-[#101010] text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#C4EE22] transition-colors cursor-pointer"
                >
                  Post Demo Review
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Recommendations Tabs */}
      <section className="mt-20 pt-12 border-t border-[#101010]/10 dark:border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl">
            Curated Recommendations
          </h2>
          <div className="flex items-center gap-1 overflow-x-auto">
            {(
              [
                { id: 'also-like', label: 'You May Also Like' },
                { id: 'similar', label: 'Similar Sneakers' },
                { id: 'trending', label: `Trending in ${product.category}` },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setRecTab(item.id)}
                className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  recTab === item.id
                    ? 'bg-[#101010] text-[#F5F5F0] dark:bg-[#D6FF35] dark:text-[#101010]'
                    : 'text-[#5A5A5A] dark:text-[#9A9A9A] hover:bg-[#101010]/5 dark:hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeRecList.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {/* Recently Viewed */}
      {recentlyViewedProducts.length > 0 && (
        <section className="mt-20 pt-12 border-t border-[#101010]/10 dark:border-white/10">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl">
              Recently Viewed
            </h2>
            <Link
              to="/profile"
              className="text-xs font-semibold uppercase tracking-[0.1em] underline underline-offset-4"
            >
              Manage History
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentlyViewedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile Add-to-Cart Bar */}
      <div className="fixed lg:hidden inset-x-0 bottom-0 z-40 px-4 py-3 bg-[#F5F5F0]/95 dark:bg-[#101010]/95 backdrop-blur-md border-t border-[#101010]/10 dark:border-white/10 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold line-clamp-1">{product.name}</p>
          <p className="text-sm font-mono tabular-nums">{formatPrice(product.price)}</p>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className="px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] bg-[#D6FF35] text-[#101010] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
        >
          {product.inStock ? 'Add to Cart' : 'Sold Out'}
        </button>
      </div>

      {/* Lightbox Zoom Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[95] bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close zoom view"
              className="absolute top-6 right-6 w-11 h-11 flex items-center justify-center bg-white/10 text-white hover:bg-[#D6FF35] hover:text-[#101010] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activeImage || activeColor.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[85vh] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <SizeGuideModal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </div>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { PRODUCTS, Product } from '../data/products';
import { formatPrice } from '../utils/format';
import { SmartImage } from '../components/SmartImage';

export function WishlistPage() {
  const { ids, removeItem } = useWishlist();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const savedProducts = ids
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((item): item is Product => Boolean(item));

  const handleMoveToCart = (product: Product) => {
    if (!product.inStock) {
      showToast({
        title: 'Currently sold out',
        description: 'Open product details to track restock updates.',
        tone: 'error',
      });
      return;
    }
    const size = product.sizes.includes(9.5) ? 9.5 : product.sizes[0];
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.colorways[0].image,
      colorName: product.colorways[0].name,
      size,
      quantity: 1,
    });
    showToast({
      title: 'Added to cart',
      description: `${product.name} · US ${size}`,
      tone: 'lime',
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
      <div className="pb-8 border-b border-[#101010]/10 dark:border-white/10">
        <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
          Saved Pairs
        </p>
        <h1 className="mt-2 font-display font-bold uppercase text-5xl sm:text-6xl leading-[0.94]">
          Wishlist
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="py-24 text-center max-w-md mx-auto">
          <Heart className="w-10 h-10 mx-auto text-[#858585]" strokeWidth={1.5} />
          <h2 className="mt-5 font-display text-3xl uppercase tracking-wide">
            Your wishlist is empty
          </h2>
          <p className="mt-2 text-sm text-[#858585] leading-relaxed">
            Save silhouettes you want to revisit later. Everything stays stored locally in your browser.
          </p>
          <Link
            to="/discover"
            className="mt-8 inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] bg-[#101010] text-[#F5F5F0] dark:bg-[#D6FF35] dark:text-[#101010]"
          >
            <span>Explore Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {savedProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col border-b border-[#101010]/10 dark:border-white/10 pb-6"
            >
              <Link
                to={`/product/${product.slug}`}
                className="aspect-[4/3] overflow-hidden bg-[#ECECE6] dark:bg-[#171717]"
              >
                <SmartImage
                  src={product.colorways[0].image}
                  alt={product.name}
                  objectPosition={product.colorways[0].objectPosition}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </Link>

              <div className="pt-4 flex-1 flex flex-col">
                <p className="text-xs text-[#858585]">
                  {product.brand} · {product.category}
                </p>
                <Link
                  to={`/product/${product.slug}`}
                  className="mt-1 text-lg font-semibold hover:underline underline-offset-4 decoration-[#D6FF35]"
                >
                  {product.name}
                </Link>
                <p className="mt-1.5 font-mono text-sm tabular-nums">
                  {formatPrice(product.price)}
                </p>

                <div className="mt-auto pt-5 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleMoveToCart(product)}
                    disabled={!product.inStock}
                    className={`flex-1 py-2.5 px-4 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                      product.inStock
                        ? 'bg-[#D6FF35] text-[#101010] hover:bg-[#C4EE22]'
                        : 'bg-[#858585]/25 text-[#858585] cursor-not-allowed'
                    }`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{product.inStock ? 'Add to Cart' : 'Sold Out'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      removeItem(product.id);
                      showToast({
                        title: 'Removed from wishlist',
                        description: product.name,
                      });
                    }}
                    aria-label={`Remove ${product.name}`}
                    className="w-10 h-10 flex items-center justify-center border border-[#101010]/20 dark:border-white/20 hover:border-red-500 hover:text-red-500 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

import { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, GitCompareArrows, Heart, Plus } from 'lucide-react';
import { Product } from '../data/products';
import { formatPrice } from '../utils/format';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useCompare } from '../context/CompareContext';
import { useQuickView } from '../context/QuickViewContext';
import { useToast } from '../context/ToastContext';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
}

function ProductCardBase({ product }: ProductCardProps) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const { hasItem, toggleItem } = useWishlist();
  const { addItem } = useCart();
  const { hasItem: inCompare, toggleItem: toggleCompare } = useCompare();
  const { openQuickView } = useQuickView();
  const { showToast } = useToast();

  const saved = hasItem(product.id);
  const compared = inCompare(product.id);
  const activeColor = product.colorways[selectedColorIdx] || product.colorways[0];

  const handleToggleWishlist = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    const added = toggleItem(product.id);
    showToast({
      title: added ? 'Saved to wishlist' : 'Removed from wishlist',
      description: `${product.brand} ${product.name}`,
    });
  };

  const handleToggleCompare = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    const result = toggleCompare(product.id);
    if (result.limitReached) {
      showToast({
        title: 'Compare limit reached',
        description: 'Maximum 4 sneakers can be compared at once.',
        tone: 'error',
      });
      return;
    }
    showToast({
      title: result.added ? 'Added to compare' : 'Removed from compare',
      description: `${product.brand} ${product.name}`,
    });
  };

  const handleQuickView = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    openQuickView(product);
  };

  const handleQuickAdd = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (!product.inStock) {
      showToast({
        title: 'Currently out of stock',
        description: 'Open product details to track restock updates.',
        tone: 'error',
      });
      return;
    }
    const defaultSize = product.sizes.includes(9.5) ? 9.5 : product.sizes[0];
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: activeColor.image,
      colorName: activeColor.name,
      size: defaultSize,
      quantity: 1,
    });
    showToast({
      title: 'Added to cart',
      description: `${product.name} · ${activeColor.name} · US ${defaultSize}`,
      tone: 'lime',
    });
  };

  return (
    <article className="group flex flex-col h-full">
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#ECECE6] dark:bg-[#171717]"
      >
        <SmartImage
          src={activeColor.image}
          alt={`${product.brand} ${product.name} in ${activeColor.name}`}
          objectPosition={activeColor.objectPosition}
          className="w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-105 group-hover:opacity-0"
        />
        <SmartImage
          src={activeColor.secondaryImage}
          alt={`${product.brand} ${product.name} alternate angle`}
          className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-100"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className="w-9 h-9 flex items-center justify-center bg-[#F5F5F0]/90 dark:bg-[#101010]/85 text-[#101010] dark:text-[#F5F5F0] backdrop-blur-sm transition-transform duration-200 hover:scale-105 cursor-pointer"
          >
            <Heart
              className="w-4 h-4"
              strokeWidth={1.75}
              fill={saved ? '#D6FF35' : 'none'}
              color={saved ? '#101010' : 'currentColor'}
            />
          </button>

          <button
            type="button"
            onClick={handleToggleCompare}
            aria-label={compared ? `Remove ${product.name} from compare` : `Compare ${product.name}`}
            title={compared ? 'In compare' : 'Compare'}
            className={`w-9 h-9 flex items-center justify-center backdrop-blur-sm transition-all duration-200 hover:scale-105 cursor-pointer ${
              compared
                ? 'bg-[#D6FF35] text-[#101010]'
                : 'bg-[#F5F5F0]/90 dark:bg-[#101010]/85 text-[#101010] dark:text-[#F5F5F0]'
            }`}
          >
            <GitCompareArrows className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="absolute left-3 right-3 bottom-3 flex items-center gap-2 z-10 opacity-100 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300">
          <button
            type="button"
            onClick={handleQuickView}
            className="h-9 px-3 flex items-center justify-center gap-1.5 bg-[#F5F5F0]/95 dark:bg-[#101010]/90 text-[#101010] dark:text-[#F5F5F0] text-[11px] font-semibold uppercase tracking-[0.08em] hover:bg-[#101010] hover:text-[#F5F5F0] dark:hover:bg-white dark:hover:text-[#101010] transition-colors cursor-pointer shrink-0"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>

          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={!product.inStock}
            className={`flex-1 h-9 px-3 flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
              product.inStock
                ? 'bg-[#D6FF35] text-[#101010] hover:bg-[#C4EE22]'
                : 'bg-[#101010]/80 text-[#F5F5F0] cursor-not-allowed'
            }`}
          >
            {product.inStock ? (
              <>
                <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                <span>Add</span>
              </>
            ) : (
              <span>Sold Out</span>
            )}
          </button>
        </div>
      </Link>

      <div className="flex flex-col flex-1 pt-4">
        <div className="flex items-center justify-between gap-2 text-xs text-[#6E6E6E] dark:text-[#8E8E8E]">
          <span>
            {product.brand}
            {product.tag ? ` · ${product.tag}` : ''}
          </span>
          <div className="flex items-center gap-1.5" aria-label="Color variants">
            {product.colorways.map((colorway, idx) => (
              <button
                key={colorway.name}
                type="button"
                onClick={() => setSelectedColorIdx(idx)}
                title={colorway.name}
                aria-label={`Select ${colorway.name} colorway`}
                className={`w-3.5 h-3.5 border transition-transform cursor-pointer ${
                  selectedColorIdx === idx
                    ? 'scale-110 border-[#101010] dark:border-[#D6FF35]'
                    : 'border-black/25 dark:border-white/25 hover:scale-105'
                }`}
                style={{ backgroundColor: colorway.hex }}
              />
            ))}
          </div>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="mt-1.5 text-base font-semibold text-[#101010] dark:text-[#F5F5F0] hover:underline underline-offset-4 decoration-[#D6FF35]"
        >
          {product.name}
        </Link>

        <div className="mt-auto pt-2 flex items-baseline gap-2.5 font-mono text-sm tabular-nums">
          <span className="font-medium text-[#101010] dark:text-[#F5F5F0]">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-[#858585] line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export const ProductCard = memo(ProductCardBase);

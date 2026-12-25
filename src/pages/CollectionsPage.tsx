import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { BRAND_COLLECTIONS } from '../data/collections';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';

export function CollectionsPage() {
  const { brandSlug } = useParams<{ brandSlug?: string }>();

  const selectedCollection = brandSlug
    ? BRAND_COLLECTIONS.find((c) => c.slug === brandSlug)
    : undefined;

  if (selectedCollection) {
    const items = PRODUCTS.filter((p) => p.brand === selectedCollection.brand);

    return (
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <Link
          to="/collections"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#858585] hover:text-[#101010] dark:hover:text-[#D6FF35] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Collections</span>
        </Link>

        <div className="mt-8 relative aspect-[21/9] min-h-[260px] bg-[#141414] overflow-hidden flex items-end">
          <SmartImage
            src={selectedCollection.image}
            alt={selectedCollection.brand}
            objectPosition={selectedCollection.objectPosition}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/15" />
          <div className="relative z-10 p-6 sm:p-10 text-[#F5F5F0]">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#D6FF35]">
              {selectedCollection.tagline}
            </p>
            <h1 className="mt-2 font-display font-bold uppercase text-5xl sm:text-6xl lg:text-7xl leading-none">
              {selectedCollection.brand}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#D0D0CC] max-w-xl">
              {selectedCollection.description}
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
      <div className="pb-8 border-b border-[#101010]/10 dark:border-white/10">
        <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
          Six Houses
        </p>
        <h1 className="mt-2 font-display font-bold uppercase text-5xl sm:text-6xl lg:text-7xl leading-[0.92]">
          Collections
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#5A5A5A] dark:text-[#9A9A9A] max-w-xl">
          Explore curated footwear capsules spanning aerodynamic runners, heritage court leathers, and tonal everyday staples.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {BRAND_COLLECTIONS.map((col) => {
          const count = PRODUCTS.filter((p) => p.brand === col.brand).length;
          return (
            <Link
              key={col.slug}
              to={`/collections/${col.slug}`}
              className="group relative aspect-[4/3] overflow-hidden bg-[#151515] block"
            >
              <SmartImage
                src={col.image}
                alt={col.brand}
                objectPosition={col.objectPosition}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between text-[#F5F5F0]">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#D6FF35]">
                    {count} {count === 1 ? 'model' : 'models'}
                  </p>
                  <h2 className="mt-1 font-display font-bold uppercase text-4xl leading-none">
                    {col.brand}
                  </h2>
                </div>
                <ArrowUpRight className="w-5 h-5 group-hover:text-[#D6FF35] transition-colors" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

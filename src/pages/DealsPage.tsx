import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, STUDIO_MEDIA } from '../data/products';
import { formatPrice } from '../utils/format';
import { Breadcrumb } from '../components/Breadcrumb';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';

export function DealsPage() {
  const discounted = PRODUCTS.filter(
    (p) => typeof p.originalPrice === 'number' && p.originalPrice > p.price
  );

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Special Deals' }]} />

      <div className="mt-6 relative aspect-[21/9] min-h-[260px] bg-[#141414] overflow-hidden flex items-end">
        <SmartImage
          src={STUDIO_MEDIA.heroCampaign}
          alt="Seasonal archival deals showcase"
          objectPosition="75% center"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-transparent" />
        <div className="relative z-10 p-6 sm:p-10 text-[#F5F5F0] max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#D6FF35]">
            Archive Markdowns · Demo Pricing
          </p>
          <h1 className="mt-2 font-display font-bold uppercase text-5xl sm:text-6xl lg:text-7xl leading-[0.92]">
            Special Deals
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#D0D0CC]">
            Limited-run seasonal reductions across flagship runners and everyday minimalist knit silhouettes.
          </p>
        </div>
      </div>

      <div className="mt-12 divide-y divide-[#101010]/10 dark:divide-white/10">
        {discounted.map((product) => {
          const orig = product.originalPrice || product.price;
          const pct = Math.round(((orig - product.price) / orig) * 100);
          return (
            <div
              key={product.id}
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              <Link
                to={`/product/${product.slug}`}
                className="md:col-span-4 aspect-[4/3] bg-[#ECECE6] dark:bg-[#171717] overflow-hidden"
              >
                <SmartImage
                  src={product.colorways[0].image}
                  alt={product.name}
                  objectPosition={product.colorways[0].objectPosition}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </Link>

              <div className="md:col-span-5">
                <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#858585]">
                  {product.brand} · Save {pct}%
                </p>
                <Link
                  to={`/product/${product.slug}`}
                  className="mt-1 block font-display font-bold uppercase text-3xl sm:text-4xl hover:underline underline-offset-4 decoration-[#D6FF35]"
                >
                  {product.name}
                </Link>
                <p className="mt-2 text-sm text-[#5A5A5A] dark:text-[#A8A8A8] leading-relaxed">
                  {product.shortDescription}
                </p>
              </div>

              <div className="md:col-span-3 flex md:flex-col items-baseline md:items-end justify-between gap-3">
                <div className="font-mono tabular-nums text-right">
                  <span className="text-2xl font-medium">{formatPrice(product.price)}</span>
                  <span className="ml-2 text-sm text-[#858585] line-through">
                    {formatPrice(orig)}
                  </span>
                </div>
                <Link
                  to={`/product/${product.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D6FF35] text-[#101010] text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#C4EE22] transition-colors whitespace-nowrap"
                >
                  <span>Shop Deal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <section className="mt-16 pt-12 border-t border-[#101010]/10 dark:border-white/10">
        <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl mb-8">
          Quick Browse Markdowns
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {discounted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

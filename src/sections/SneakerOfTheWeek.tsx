import { Link } from 'react-router-dom';
import { ArrowRight, Eye } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatPrice } from '../utils/format';
import { useQuickView } from '../context/QuickViewContext';
import { SmartImage } from '../components/SmartImage';

export function SneakerOfTheWeek() {
  const { openQuickView } = useQuickView();
  const featured = PRODUCTS.find((p) => p.id === 'jordan-court-monolith-02') || PRODUCTS[0];

  return (
    <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#141414] text-[#F5F5F0] overflow-hidden items-stretch">
        <div className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:min-h-[460px] overflow-hidden bg-[#0E0E0E]">
          <SmartImage
            src={featured.colorways[0].image}
            alt={`Sneaker of the Week: ${featured.name}`}
            objectPosition={featured.colorways[0].objectPosition}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#141414]/60 hidden lg:block" />
        </div>

        <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#D6FF35]">
              Sneaker of the Week
            </p>
            <h2 className="mt-3 font-display font-bold uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.94]">
              {featured.name}
            </h2>
            <p className="mt-2 text-xs font-mono uppercase tracking-[0.12em] text-[#9A9A9A]">
              {featured.brand} · {featured.category} · {featured.sku}
            </p>
            <p className="mt-5 text-sm sm:text-base text-[#C8C8C4] leading-relaxed">
              {featured.description}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex items-baseline justify-between mb-6">
              <span className="text-xs uppercase tracking-[0.1em] text-[#9A9A9A]">
                Edition Price
              </span>
              <span className="font-mono text-2xl font-medium tabular-nums">
                {formatPrice(featured.price)}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={`/product/${featured.slug}`}
                className="flex-1 min-w-[160px] py-3.5 px-6 inline-flex items-center justify-center gap-2 bg-[#D6FF35] text-[#101010] text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#C4EE22] transition-colors whitespace-nowrap"
              >
                <span>Explore Pair</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => openQuickView(featured)}
                className="py-3.5 px-5 inline-flex items-center justify-center gap-2 border border-white/25 text-[#F5F5F0] text-xs font-semibold uppercase tracking-[0.1em] hover:border-[#D6FF35] hover:text-[#D6FF35] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Eye className="w-4 h-4" />
                <span>Quick View</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

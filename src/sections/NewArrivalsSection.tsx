import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatPrice } from '../utils/format';
import { fadeUpVariant, staggerContainer } from '../animations/variants';
import { SmartImage } from '../components/SmartImage';

export function NewArrivalsSection() {
  const arrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);

  return (
    <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#101010]/10 dark:border-white/10">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
            Fresh Releases
          </p>
          <h2 className="mt-2 font-display font-bold uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.95]">
            New Arrivals
          </h2>
        </div>
        <Link
          to="/new-arrivals"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] underline underline-offset-4 hover:text-[#101010] dark:hover:text-[#D6FF35] transition-colors whitespace-nowrap shrink-0"
        >
          <span>View all drops</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {arrivals.map((product) => (
          <motion.article
            key={product.id}
            variants={fadeUpVariant}
            className="group grid grid-cols-1 sm:grid-cols-12 gap-5 pb-8 border-b border-[#101010]/10 dark:border-white/10 items-stretch"
          >
            <Link
              to={`/product/${product.slug}`}
              className="sm:col-span-6 aspect-[4/3] overflow-hidden bg-[#ECECE6] dark:bg-[#171717]"
            >
              <SmartImage
                src={product.colorways[0].image}
                alt={product.name}
                objectPosition={product.colorways[0].objectPosition}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>

            <div className="sm:col-span-6 flex flex-col justify-between py-1">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#858585]">
                  New Arrival · {product.brand}
                </p>
                <Link
                  to={`/product/${product.slug}`}
                  className="block mt-2 font-display font-bold uppercase text-3xl leading-[0.98] hover:underline underline-offset-4 decoration-[#D6FF35]"
                >
                  {product.name}
                </Link>
                <p className="mt-3 text-sm text-[#5A5A5A] dark:text-[#9A9A9A] leading-relaxed">
                  {product.shortDescription}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="font-mono text-base font-medium tabular-nums">
                  {formatPrice(product.price)}
                </span>
                <Link
                  to={`/product/${product.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] hover:text-[#101010] dark:hover:text-[#D6FF35] transition-colors whitespace-nowrap"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

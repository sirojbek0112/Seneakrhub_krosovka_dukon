import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_COLLECTIONS } from '../data/collections';
import { fadeUpVariant, staggerContainer } from '../animations/variants';
import { SmartImage } from '../components/SmartImage';

export function FeaturedCollections() {
  return (
    <section
      id="featured-collections"
      className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#101010]/10 dark:border-white/10">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
            Curated Houses
          </p>
          <h2 className="mt-2 font-display font-bold uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.95]">
            Featured Collections
          </h2>
        </div>
        <Link
          to="/collections"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] hover:text-[#101010] dark:hover:text-[#D6FF35] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
        >
          <span>All brands</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {BRAND_COLLECTIONS.map((item) => (
          <motion.div key={item.slug} variants={fadeUpVariant}>
            <Link
              to={`/collections/${item.slug}`}
              className="group relative block aspect-[4/3] overflow-hidden bg-[#161616] transition-transform duration-300 hover:-translate-y-1"
            >
              <SmartImage
                src={item.image}
                alt={`${item.brand} sneaker collection`}
                objectPosition={item.objectPosition}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 group-hover:from-black/90 transition-colors duration-300" />

              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4 text-[#F5F5F0]">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#D6FF35]">
                    {item.tagline}
                  </p>
                  <h3 className="mt-1 font-display font-bold uppercase text-3xl sm:text-4xl leading-none">
                    {item.brand}
                  </h3>
                  <p className="mt-2 text-xs text-[#C8C8C8] max-w-[26ch] opacity-90 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300">
                    {item.description}
                  </p>
                </div>

                <span className="w-10 h-10 flex items-center justify-center border border-white/30 group-hover:bg-[#D6FF35] group-hover:border-[#D6FF35] group-hover:text-[#101010] transition-colors shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

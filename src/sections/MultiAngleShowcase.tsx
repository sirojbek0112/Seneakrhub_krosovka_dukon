import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import { SHOWCASE_ANGLES } from '../data/collections';
import { CINEMA_EASE } from '../animations/variants';
import { SmartImage } from '../components/SmartImage';

export function MultiAngleShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const active = SHOWCASE_ANGLES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SHOWCASE_ANGLES.length) % SHOWCASE_ANGLES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SHOWCASE_ANGLES.length);
  };

  return (
    <section className="w-full bg-[#101010] text-[#F5F5F0] py-20 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#D6FF35]">
              Studio Inspection
            </p>
            <h2 className="mt-2 font-display font-bold uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.95]">
              Multi-Angle Showcase
            </h2>
          </div>
          <p className="text-sm text-[#9A9A9A] max-w-md leading-relaxed">
            Inspect four calibrated studio photographs of the Air Aero Volt Runner across profile, macro outsole, knit texture, and on-foot motion.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-8 relative aspect-[16/10] bg-[#161616] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: zoomed ? 1.45 : 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.42, ease: CINEMA_EASE }}
                className="w-full h-full cursor-zoom-in"
                onClick={() => setZoomed((z) => !z)}
              >
                <SmartImage
                  src={active.image}
                  alt={active.heading}
                  objectPosition={active.objectPosition}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-4 right-4 flex items-center gap-2 z-10">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
                className="w-10 h-10 flex items-center justify-center bg-[#101010]/85 border border-white/20 text-[#F5F5F0] hover:border-[#D6FF35] hover:text-[#D6FF35] transition-colors cursor-pointer"
              >
                {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous angle"
                className="w-10 h-10 flex items-center justify-center bg-[#101010]/85 border border-white/20 text-[#F5F5F0] hover:border-[#D6FF35] hover:text-[#D6FF35] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next angle"
                className="w-10 h-10 flex items-center justify-center bg-[#101010]/85 border border-white/20 text-[#F5F5F0] hover:border-[#D6FF35] hover:text-[#D6FF35] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between">
            <div className="space-y-3">
              {SHOWCASE_ANGLES.map((angle, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={angle.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setZoomed(false);
                    }}
                    className={`w-full text-left p-4 border-b transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#D6FF35] bg-white/[0.04]'
                        : 'border-white/10 hover:bg-white/[0.02]'
                    }`}
                  >
                    <p
                      className={`text-xs font-mono tracking-wider ${
                        isSelected ? 'text-[#D6FF35]' : 'text-[#858585]'
                      }`}
                    >
                      {angle.label}
                    </p>
                    <p className="mt-1 font-display text-2xl uppercase tracking-wide text-[#F5F5F0]">
                      {angle.heading}
                    </p>
                    {isSelected && (
                      <p className="mt-2 text-xs text-[#A8A8A8] leading-relaxed">
                        {angle.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between gap-4">
              <span className="text-xs font-mono text-[#9A9A9A]">{active.spec}</span>
              <Link
                to="/product/nike-air-aero-volt"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#D6FF35] hover:underline underline-offset-4 whitespace-nowrap"
              >
                <span>Open Details</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

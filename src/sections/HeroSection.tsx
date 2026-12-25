import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { STUDIO_MEDIA } from '../data/products';
import { CINEMA_EASE } from '../animations/variants';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';
import { SmartImage } from '../components/SmartImage';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (mediaRef.current) {
        gsap.to(mediaRef.current, {
          yPercent: 12,
          scale: 1.07,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      if (copyRef.current) {
        gsap.to(copyRef.current, {
          yPercent: -10,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !mediaRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 12;
    gsap.to(mediaRef.current, {
      x: -x,
      y: -y,
      duration: 0.7,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handleMouseLeave = () => {
    if (prefersReduced || !mediaRef.current) return;
    gsap.to(mediaRef.current, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[calc(100svh-76px)] max-h-[960px] flex items-center bg-[#101010] text-[#F5F5F0] overflow-hidden"
    >
      <div
        ref={mediaRef}
        className="absolute inset-0 will-change-transform scale-[1.03]"
      >
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, ease: CINEMA_EASE }}
          className="w-full h-full"
        >
          <SmartImage
            src={STUDIO_MEDIA.heroCampaign}
            alt="Suspended matte black and bone white flagship running sneaker with volt lime heel accent"
            loading="eager"
            objectPosition="72% center"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>

      {/* Measured contrast scrim ensuring crisp legibility across desktop and mobile */}
      <div
        className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#101010]/95 via-[#101010]/68 to-[#101010]/15 lg:from-[#101010]/92 lg:via-[#101010]/45 lg:to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32 pointer-events-none bg-gradient-to-t from-[#101010] to-transparent"
        aria-hidden="true"
      />

      <div
        ref={copyRef}
        className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24"
      >
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: CINEMA_EASE }}
          className="text-xs font-mono uppercase tracking-[0.18em] text-[#D6FF35] mb-5"
        >
          New Collection · Winter 2026
        </motion.div>

        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.18, ease: CINEMA_EASE }}
          className="font-display font-bold uppercase text-[clamp(3.2rem,8.5vw,7.5rem)] leading-[0.9] tracking-[-0.01em] max-w-3xl text-[#F5F5F0]"
        >
          Step into the future.
        </motion.h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, delay: 0.28, ease: CINEMA_EASE }}
          className="mt-5 text-lg sm:text-2xl font-medium text-[#EAEAE4] max-w-xl"
        >
          Discover your next obsession.
        </motion.p>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.36, ease: CINEMA_EASE }}
          className="mt-3 text-sm sm:text-base text-[#A8A8A8] max-w-md leading-relaxed"
        >
          Discover premium sneakers designed for movement, identity and style.
        </motion.p>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.44, ease: CINEMA_EASE }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Link
            to="/discover"
            className="inline-flex items-center gap-3 px-7 py-4 bg-[#D6FF35] text-[#101010] text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#C4EE22] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.25} />
          </Link>

          <Link
            to="/product/nike-air-aero-volt"
            className="inline-flex items-center gap-2 px-6 py-4 border border-white/25 text-[#F5F5F0] text-xs font-semibold uppercase tracking-[0.12em] hover:border-[#D6FF35] hover:text-[#D6FF35] transition-colors whitespace-nowrap shrink-0"
          >
            View Flagship Pair
          </Link>
        </motion.div>
      </div>

      <motion.a
        href="#featured-collections"
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.6 }}
        className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#9A9A9A] hover:text-[#D6FF35] transition-colors"
      >
        <span>Scroll</span>
        <ArrowDown className="w-3.5 h-3.5" />
      </motion.a>
    </section>
  );
}

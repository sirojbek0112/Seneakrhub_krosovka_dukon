import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { STUDIO_MEDIA } from '../data/products';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';
import { SmartImage } from '../components/SmartImage';

gsap.registerPlugin(ScrollTrigger);

export function BrandStorySection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced || !wrapperRef.current || !imageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { yPercent: -6, scale: 1.08 },
        {
          yPercent: 6,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      ref={wrapperRef}
      className="relative w-full min-h-[620px] flex items-center bg-[#101010] text-[#F5F5F0] overflow-hidden"
    >
      <div ref={imageRef} className="absolute inset-0 will-change-transform">
        <SmartImage
          src={STUDIO_MEDIA.brandStory}
          alt="Athlete wearing matte black and bone sneakers walking up brutalist concrete stairs"
          objectPosition="center center"
          className="w-full h-full object-cover"
        />
      </div>

      <div
        className="absolute inset-0 bg-gradient-to-r from-[#101010]/90 via-[#101010]/65 to-[#101010]/30"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#D6FF35]">
          Brand Story
        </p>

        <h2 className="mt-5 font-display font-bold uppercase text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.94] max-w-3xl">
          More than sneakers.
          <br />
          It&apos;s your identity.
        </h2>

        <p className="mt-6 text-base sm:text-lg text-[#DCDCD6] max-w-lg leading-relaxed">
          SneakerHub — style, movement and individuality meet. Explore your style. Find your identity.
        </p>

        <Link
          to="/about"
          className="mt-9 inline-flex items-center gap-3 px-7 py-4 bg-[#F5F5F0] text-[#101010] text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#D6FF35] transition-colors whitespace-nowrap"
        >
          <span>Read Our Story</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}

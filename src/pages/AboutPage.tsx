import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STUDIO_MEDIA } from '../data/products';
import { SmartImage } from '../components/SmartImage';

export function AboutPage() {
  return (
    <div>
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-24">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#858585]">
          Brand Story
        </p>
        <h1 className="mt-3 font-display font-bold uppercase text-[clamp(3.2rem,7vw,6.2rem)] leading-[0.9] max-w-4xl">
          More than sneakers. It&apos;s your identity.
        </h1>
        <p className="mt-6 text-lg text-[#5A5A5A] dark:text-[#A8A8A8] max-w-2xl leading-relaxed">
          SneakerHub curates architectural footwear where engineering discipline meets cultural permanence. Every release is selected for material honesty, proportion, and kinetic purpose.
        </p>

        <div className="mt-12 aspect-[16/9] bg-[#151515] overflow-hidden">
          <SmartImage
            src={STUDIO_MEDIA.brandStory}
            alt="Editorial sneaker movement photography on concrete architecture"
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section
        id="mission"
        className="border-t border-[#101010]/10 dark:border-white/10 bg-[#ECECE6] dark:bg-[#141414]"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
                Our Mission
              </p>
              <h2 className="mt-3 font-display font-bold uppercase text-4xl sm:text-5xl leading-[0.95]">
                Curated over crowded.
              </h2>
            </div>
            <p className="mt-6 text-base text-[#4A4A4A] dark:text-[#B2B2AC] leading-relaxed">
              We strip away endless countdown noise and visual clutter so collectors and everyday runners can inspect silhouettes properly — material texture, outsole geometry, colorway balance, and true sizing clarity.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="aspect-[4/3] overflow-hidden bg-[#171717]">
              <SmartImage
                src={STUDIO_MEDIA.jordanRetro}
                alt="High-top tumbled leather basketball sneaker on dark basalt"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden bg-[#EAEAE4]">
              <SmartImage
                src={STUDIO_MEDIA.nbLifestyle}
                alt="Layered suede running sneaker resting on concrete plinth"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="culture" className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 aspect-[4/3] bg-[#141414] overflow-hidden">
            <SmartImage
              src={STUDIO_MEDIA.angleShowcase}
              alt="Carbon shank macro sneaker detail"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#858585]">
              Sneaker Culture
            </p>
            <h2 className="mt-3 font-display font-bold uppercase text-4xl sm:text-5xl leading-[0.95]">
              Built where street craft meets performance labs.
            </h2>
            <p className="mt-5 text-base text-[#5A5A5A] dark:text-[#A8A8A8] leading-relaxed">
              From 1985 leather court staples to supercritical carbon-plated distance runners, SneakerHub brings six iconic houses into a single quiet, cinematic gallery built for discerning rotation builders.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 pt-8 border-t border-[#101010]/10 dark:border-white/10">
              <div>
                <p className="font-display font-bold text-4xl tabular-nums">6</p>
                <p className="text-xs text-[#858585] mt-1">Iconic Houses</p>
              </div>
              <div>
                <p className="font-display font-bold text-4xl tabular-nums">12</p>
                <p className="text-xs text-[#858585] mt-1">Curated Pairs</p>
              </div>
              <div>
                <p className="font-display font-bold text-4xl tabular-nums">4</p>
                <p className="text-xs text-[#858585] mt-1">Studio Angles</p>
              </div>
            </div>

            <Link
              to="/discover"
              className="mt-10 inline-flex items-center gap-3 px-7 py-4 bg-[#D6FF35] text-[#101010] text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#C4EE22] transition-colors"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

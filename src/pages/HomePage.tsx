import { HeroSection } from '../sections/HeroSection';
import { FeaturedCollections } from '../sections/FeaturedCollections';
import { SneakerOfTheWeek } from '../sections/SneakerOfTheWeek';
import { TrendingShowcase } from '../sections/TrendingShowcase';
import { MultiAngleShowcase } from '../sections/MultiAngleShowcase';
import { NewArrivalsSection } from '../sections/NewArrivalsSection';
import { BrandStorySection } from '../sections/BrandStorySection';

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <SneakerOfTheWeek />
      <FeaturedCollections />
      <TrendingShowcase />
      <MultiAngleShowcase />
      <NewArrivalsSection />
      <BrandStorySection />
    </div>
  );
}

import { BrandName, STUDIO_MEDIA } from './products';

export interface BrandCollection {
  brand: BrandName;
  slug: string;
  tagline: string;
  description: string;
  image: string;
  objectPosition?: string;
}

export const BRAND_COLLECTIONS: BrandCollection[] = [
  {
    brand: 'Nike',
    slug: 'nike',
    tagline: 'Aerodynamic precision',
    description: 'Sculpted cushioning systems and responsive urban silhouettes.',
    image: STUDIO_MEDIA.heroCampaign,
    objectPosition: 'right center',
  },
  {
    brand: 'Adidas',
    slug: 'adidas',
    tagline: 'Engineered propulsion',
    description: 'Seamless technical knits tuned for speed and clean lines.',
    image: STUDIO_MEDIA.adidasRunner,
    objectPosition: 'center center',
  },
  {
    brand: 'Jordan',
    slug: 'jordan',
    tagline: 'Court architecture',
    description: 'Heavyweight tumbled leathers grounded in heritage geometry.',
    image: STUDIO_MEDIA.jordanRetro,
    objectPosition: 'center center',
  },
  {
    brand: 'New Balance',
    slug: 'new-balance',
    tagline: 'Tactile craft',
    description: 'Layered pigskin suede and balanced stability for daily wear.',
    image: STUDIO_MEDIA.nbLifestyle,
    objectPosition: 'center center',
  },
  {
    brand: 'Puma',
    slug: 'puma',
    tagline: 'Raw biomechanics',
    description: 'Exposed carbon torsion bridges and aggressive street traction.',
    image: STUDIO_MEDIA.angleShowcase,
    objectPosition: 'center center',
  },
  {
    brand: 'Asics',
    slug: 'asics',
    tagline: 'Kinetic harmony',
    description: 'Structured neutral palettes built for endurance and movement.',
    image: STUDIO_MEDIA.brandStory,
    objectPosition: 'center bottom',
  },
];

export const SHOWCASE_ANGLES = [
  {
    id: 'profile',
    label: '01. Suspension Profile',
    heading: 'Sculpted Flight Geometry',
    description:
      'Suspended monofilament upper balanced over a hollowed dual-density midsole for effortless forward pitch.',
    spec: '248 g · 8 mm drop',
    image: STUDIO_MEDIA.heroCampaign,
    objectPosition: 'right center',
  },
  {
    id: 'outsole',
    label: '02. Carbon Outsole Macro',
    heading: 'Volt Shank Architecture',
    description:
      'Rear three-quarter view exposes the molded torsion bridge and high-abrasion rubber strike pods.',
    spec: 'Carbon composite shank',
    image: STUDIO_MEDIA.angleShowcase,
    objectPosition: 'center center',
  },
  {
    id: 'materials',
    label: '03. Surface Contrast',
    heading: 'Monochrome Knit & Metallic',
    description:
      'Daylight studio framing highlights breathable engineered weave against brushed silver overlays.',
    spec: 'Zoned micro-perforation',
    image: STUDIO_MEDIA.adidasRunner,
    objectPosition: 'center center',
  },
  {
    id: 'editorial',
    label: '04. On-Foot Motion',
    heading: 'Built for Concrete',
    description:
      'Field-tested proportions designed to anchor tailored technical apparel across sharp urban light.',
    spec: 'True to size · Unisex',
    image: STUDIO_MEDIA.brandStory,
    objectPosition: 'center bottom',
  },
];

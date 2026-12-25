export const STUDIO_MEDIA = {
  heroCampaign: '/src/assets/images/hero_sneaker_campaign_1798180608996.jpg',
  jordanRetro: '/src/assets/images/sneaker_jordan_retro_1798180607047.jpg',
  adidasRunner: '/src/assets/images/sneaker_adidas_runner_1798180607685.jpg',
  nbLifestyle: '/src/assets/images/sneaker_nb_lifestyle_1798180609320.jpg',
  angleShowcase: '/src/assets/images/sneaker_angle_showcase_1798180609550.jpg',
  brandStory: '/src/assets/images/brand_story_editorial_1798180608755.jpg',
} as const;

export type BrandName =
  | 'Nike'
  | 'Adidas'
  | 'Jordan'
  | 'New Balance'
  | 'Puma'
  | 'Asics';

export type GenderOption = 'Men' | 'Women' | 'Unisex';
export type CategoryOption = 'Running' | 'Basketball' | 'Lifestyle' | 'Performance';

export interface ProductColorway {
  name: string;
  hex: string;
  image: string;
  secondaryImage: string;
  objectPosition?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  date: string;
  rating: number;
  title: string;
  body: string;
  verifiedSize: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brand: BrandName;
  price: number;
  originalPrice?: number;
  tag?: 'NEW' | 'TRENDING' | 'LIMITED';
  isNewArrival?: boolean;
  isTrending?: boolean;
  popularity: number;
  releasedAt: string;
  gender: GenderOption;
  category: CategoryOption;
  inStock: boolean;
  stockCount: number;
  shortDescription: string;
  description: string;
  sizes: number[];
  colorways: ProductColorway[];
  gallery: {
    url: string;
    label: string;
    objectPosition?: string;
  }[];
  specs: ProductSpec[];
  reviews: ProductReview[];
}

export const ALL_BRANDS: BrandName[] = [
  'Nike',
  'Adidas',
  'Jordan',
  'New Balance',
  'Puma',
  'Asics',
];

export const ALL_SIZES: number[] = [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13];

export const ALL_COLORS: { name: string; hex: string }[] = [
  { name: 'Obsidian', hex: '#181818' },
  { name: 'Bone', hex: '#EAEAE4' },
  { name: 'Stone Grey', hex: '#858585' },
  { name: 'Volt Lime', hex: '#D6FF35' },
  { name: 'Charcoal', hex: '#3A3A3A' },
];

export const ALL_GENDERS: GenderOption[] = ['Men', 'Women', 'Unisex'];
export const ALL_CATEGORIES: CategoryOption[] = [
  'Running',
  'Basketball',
  'Lifestyle',
  'Performance',
];

export const PRODUCTS: Product[] = [
  {
    id: 'nike-aero-volt-01',
    slug: 'nike-air-aero-volt',
    sku: 'NK-2601-OB',
    name: 'Air Aero Volt Runner',
    brand: 'Nike',
    price: 240,
    originalPrice: 280,
    tag: 'NEW',
    isNewArrival: true,
    isTrending: true,
    popularity: 98,
    releasedAt: '2026-12-10',
    gender: 'Unisex',
    category: 'Performance',
    inStock: true,
    stockCount: 14,
    shortDescription: 'Sculpted aerodynamic sole with carbon shank and volt heel tensioner.',
    description:
      'Engineered for high-tempo city movement, the Air Aero Volt Runner pairs a breathable monofilament matte black upper with a hollowed dual-density midsole. The volt lime heel lock anchors the foot through sharp transitions while translucent forefoot pods soften impact across asphalt.',
    sizes: [7, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
    colorways: [
      {
        name: 'Obsidian',
        hex: '#181818',
        image: STUDIO_MEDIA.heroCampaign,
        secondaryImage: STUDIO_MEDIA.angleShowcase,
        objectPosition: 'right center',
      },
      {
        name: 'Volt Lime',
        hex: '#D6FF35',
        image: STUDIO_MEDIA.angleShowcase,
        secondaryImage: STUDIO_MEDIA.heroCampaign,
        objectPosition: 'center center',
      },
      {
        name: 'Bone',
        hex: '#EAEAE4',
        image: STUDIO_MEDIA.adidasRunner,
        secondaryImage: STUDIO_MEDIA.angleShowcase,
        objectPosition: 'center center',
      },
    ],
    gallery: [
      { url: STUDIO_MEDIA.heroCampaign, label: 'Hero Three-Quarter', objectPosition: 'right center' },
      { url: STUDIO_MEDIA.angleShowcase, label: 'Outsole & Carbon Shank', objectPosition: 'center center' },
      { url: STUDIO_MEDIA.brandStory, label: 'On-Foot Editorial', objectPosition: 'center bottom' },
      { url: STUDIO_MEDIA.adidasRunner, label: 'Light Studio Profile', objectPosition: 'center center' },
    ],
    specs: [
      { label: 'Upper', value: 'Monofilament woven mesh with fused TPU ribs' },
      { label: 'Midsole', value: 'Dual-density sculpted foam + internal carbon shank' },
      { label: 'Outsole', value: 'High-abrasion zoned rubber tread' },
      { label: 'Weight', value: '248 g (US 9)' },
      { label: 'Drop', value: '8 mm heel-to-toe' },
      { label: 'Origin', value: 'Made in Vietnam' },
    ],
    reviews: [
      {
        id: 'r1',
        author: 'Daniel Park',
        location: 'Seoul',
        date: 'December 2026',
        rating: 5,
        title: 'Featherlight with zero heel slip',
        body: 'Wore these straight out of the box for a full day across Seongsu. The sculpted sole geometry gives noticeable rebound and the matte black weave catches light cleanly.',
        verifiedSize: 'US 9.5',
      },
      {
        id: 'r2',
        author: 'Elena Novak',
        location: 'Berlin',
        date: 'December 2026',
        rating: 5,
        title: 'Sharp silhouette, true to size',
        body: 'The volt detail is subtle enough for monochrome outfits yet gives the pair a signature edge. Fits true to size with generous forefoot room.',
        verifiedSize: 'US 8',
      },
    ],
  },
  {
    id: 'jordan-court-monolith-02',
    slug: 'jordan-retro-high-monolith',
    sku: 'JD-8504-BN',
    name: 'Retro High Monolith',
    brand: 'Jordan',
    price: 215,
    tag: 'TRENDING',
    isTrending: true,
    popularity: 96,
    releasedAt: '2026-11-28',
    gender: 'Men',
    category: 'Basketball',
    inStock: true,
    stockCount: 9,
    shortDescription: 'Tumbled bone leather high-top anchored by matte charcoal overlays.',
    description:
      'A disciplined architectural reimagining of the 1985 court icon. Cut from heavyweight bone tumbled leather with matte charcoal suede heel quarters and a tonal slate cupsole, the Retro High Monolith delivers court heritage stripped down to pure material contrast.',
    sizes: [8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
    colorways: [
      {
        name: 'Bone',
        hex: '#EAEAE4',
        image: STUDIO_MEDIA.jordanRetro,
        secondaryImage: STUDIO_MEDIA.brandStory,
        objectPosition: 'center center',
      },
      {
        name: 'Charcoal',
        hex: '#3A3A3A',
        image: STUDIO_MEDIA.angleShowcase,
        secondaryImage: STUDIO_MEDIA.jordanRetro,
        objectPosition: 'center center',
      },
    ],
    gallery: [
      { url: STUDIO_MEDIA.jordanRetro, label: 'Basalt Studio Profile', objectPosition: 'center center' },
      { url: STUDIO_MEDIA.brandStory, label: 'Movement Editorial', objectPosition: 'center bottom' },
      { url: STUDIO_MEDIA.angleShowcase, label: 'Sole Detail Study', objectPosition: 'center center' },
    ],
    specs: [
      { label: 'Upper', value: 'Full-grain tumbled leather & matte nubuck' },
      { label: 'Lining', value: 'Padded collar with breathable twill interior' },
      { label: 'Sole', value: 'Stitched slate rubber cupsole with pivot circle' },
      { label: 'Laces', value: 'Waxed flat cotton in Bone & Charcoal' },
      { label: 'Fit', value: 'True to size, structured ankle support' },
    ],
    reviews: [
      {
        id: 'r3',
        author: 'Marcus Sterling',
        location: 'London',
        date: 'December 2026',
        rating: 5,
        title: 'Best leather quality this season',
        body: 'The grain on the bone panels creases naturally and feels substantially thicker than standard retros. Pairs effortlessly with wide tailored trousers.',
        verifiedSize: 'US 10.5',
      },
    ],
  },
  {
    id: 'adidas-stratos-knit-03',
    slug: 'adidas-stratos-knit-silver',
    sku: 'AD-4102-SL',
    name: 'Stratos Knit Silver',
    brand: 'Adidas',
    price: 195,
    originalPrice: 225,
    tag: 'NEW',
    isNewArrival: true,
    isTrending: true,
    popularity: 93,
    releasedAt: '2026-12-06',
    gender: 'Unisex',
    category: 'Running',
    inStock: true,
    stockCount: 18,
    shortDescription: 'Chalk engineered knit runner framed by brushed metallic overlays.',
    description:
      'Designed around effortless forward momentum, the Stratos Knit Silver combines an open-weave chalk upper with heat-welded brushed silver structural cages. Its rockered midsole compresses smoothly underfoot for daily training and minimalist city wear.',
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 11, 12],
    colorways: [
      {
        name: 'Bone',
        hex: '#EAEAE4',
        image: STUDIO_MEDIA.adidasRunner,
        secondaryImage: STUDIO_MEDIA.nbLifestyle,
        objectPosition: 'center center',
      },
      {
        name: 'Stone Grey',
        hex: '#858585',
        image: STUDIO_MEDIA.nbLifestyle,
        secondaryImage: STUDIO_MEDIA.adidasRunner,
        objectPosition: 'center center',
      },
    ],
    gallery: [
      { url: STUDIO_MEDIA.adidasRunner, label: 'Daylight Side Profile', objectPosition: 'center center' },
      { url: STUDIO_MEDIA.nbLifestyle, label: 'Plinth Alternate', objectPosition: 'center center' },
      { url: STUDIO_MEDIA.angleShowcase, label: 'Tread Architecture', objectPosition: 'center center' },
    ],
    specs: [
      { label: 'Upper', value: 'Engineered circular knit + metallic TPU cage' },
      { label: 'Midsole', value: 'Supercritical rocker foam' },
      { label: 'Weight', value: '232 g (US 9)' },
      { label: 'Drop', value: '7 mm' },
      { label: 'Breathability', value: 'High — zoned forefoot perforations' },
    ],
    reviews: [
      {
        id: 'r4',
        author: 'Sora Takahashi',
        location: 'Tokyo',
        date: 'December 2026',
        rating: 5,
        title: 'Cleanest chalk runner on the shelf',
        body: 'The brushed silver overlays look refined in daylight rather than flashy. Cushioning is firm yet forgiving for long walks.',
        verifiedSize: 'US 9',
      },
    ],
  },
  {
    id: 'nb-arch-992-04',
    slug: 'new-balance-archive-992-stone',
    sku: 'NB-9920-ST',
    name: 'Archive 992 Stone',
    brand: 'New Balance',
    price: 220,
    tag: 'TRENDING',
    isTrending: true,
    popularity: 95,
    releasedAt: '2026-11-19',
    gender: 'Unisex',
    category: 'Lifestyle',
    inStock: true,
    stockCount: 11,
    shortDescription: 'Brushed pigskin suede and mesh layered atop a speckled cream sole.',
    description:
      'Built around heritage craftsmanship and quiet proportion, the Archive 992 Stone unites hairy grey pigskin suede, charcoal heel counters, and breathable ivory mesh over a subtly speckled midsole engineered for all-day urban stability.',
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colorways: [
      {
        name: 'Stone Grey',
        hex: '#858585',
        image: STUDIO_MEDIA.nbLifestyle,
        secondaryImage: STUDIO_MEDIA.adidasRunner,
        objectPosition: 'center center',
      },
      {
        name: 'Charcoal',
        hex: '#3A3A3A',
        image: STUDIO_MEDIA.jordanRetro,
        secondaryImage: STUDIO_MEDIA.nbLifestyle,
        objectPosition: 'center center',
      },
    ],
    gallery: [
      { url: STUDIO_MEDIA.nbLifestyle, label: 'Concrete Plinth Profile', objectPosition: 'center center' },
      { url: STUDIO_MEDIA.brandStory, label: 'Architectural Context', objectPosition: 'center bottom' },
      { url: STUDIO_MEDIA.adidasRunner, label: 'Light Tone Companion', objectPosition: 'center center' },
    ],
    specs: [
      { label: 'Upper', value: 'Brushed pigskin suede & wide-cell mesh' },
      { label: 'Midsole', value: 'Dual-density speckled stability foam' },
      { label: 'Heel Counter', value: 'Internal molded TPU support clip' },
      { label: 'Weight', value: '335 g (US 9)' },
      { label: 'Fit', value: 'True to size, medium-wide toebox' },
    ],
    reviews: [
      {
        id: 'r5',
        author: 'Lucas Meyer',
        location: 'Zurich',
        date: 'November 2026',
        rating: 5,
        title: 'All-day comfort without visual noise',
        body: 'Suede texture is remarkably rich in person. Easily my most worn daily pair over the past month.',
        verifiedSize: 'US 10',
      },
    ],
  },
  {
    id: 'puma-carbon-vex-05',
    slug: 'puma-velocity-carbon-vex',
    sku: 'PM-7012-OB',
    name: 'Velocity Carbon Vex',
    brand: 'Puma',
    price: 185,
    originalPrice: 210,
    tag: 'NEW',
    isNewArrival: true,
    isTrending: true,
    popularity: 89,
    releasedAt: '2026-12-03',
    gender: 'Men',
    category: 'Performance',
    inStock: true,
    stockCount: 16,
    shortDescription: 'Exposed carbon torsion shank finished in sharp volt lime contrast.',
    description:
      'Stripped down to raw biomechanics, the Velocity Carbon Vex exposes its structural midfoot shank directly beneath sculpted ivory foam grooves. Grip pods map high-wear strike zones for sure-footed speed on wet pavement.',
    sizes: [8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
    colorways: [
      {
        name: 'Volt Lime',
        hex: '#D6FF35',
        image: STUDIO_MEDIA.angleShowcase,
        secondaryImage: STUDIO_MEDIA.heroCampaign,
        objectPosition: 'center center',
      },
      {
        name: 'Obsidian',
        hex: '#181818',
        image: STUDIO_MEDIA.heroCampaign,
        secondaryImage: STUDIO_MEDIA.angleShowcase,
        objectPosition: 'right center',
      },
    ],
    gallery: [
      { url: STUDIO_MEDIA.angleShowcase, label: 'Macro Outsole Study', objectPosition: 'center center' },
      { url: STUDIO_MEDIA.heroCampaign, label: 'Dynamic Suspension', objectPosition: 'right center' },
      { url: STUDIO_MEDIA.brandStory, label: 'Stride View', objectPosition: 'center bottom' },
    ],
    specs: [
      { label: 'Plate', value: 'Split carbon-composite torsion bridge' },
      { label: 'Upper', value: 'Reinforced ballistic air-mesh' },
      { label: 'Outsole', value: 'Wet-grip compound rubber pods' },
      { label: 'Weight', value: '229 g (US 9)' },
      { label: 'Drop', value: '8 mm' },
    ],
    reviews: [
      {
        id: 'r6',
        author: 'Aziz Karimov',
        location: 'Tashkent',
        date: 'December 2026',
        rating: 5,
        title: 'Serious grip and striking outsole',
        body: 'The exposed shank under the sole looks sculptural. Cushioning stays responsive even after long evening runs.',
        verifiedSize: 'US 9.5',
      },
    ],
  },
  {
    id: 'asics-gel-kinetic-06',
    slug: 'asics-kinetic-mesh-chrome',
    sku: 'AS-3099-CH',
    name: 'Kinetic Mesh Chrome',
    brand: 'Asics',
    price: 175,
    tag: 'TRENDING',
    isTrending: true,
    popularity: 91,
    releasedAt: '2026-11-24',
    gender: 'Women',
    category: 'Running',
    inStock: true,
    stockCount: 21,
    shortDescription: 'Low-profile chalk knit runner highlighted by metallic chrome arcs.',
    description:
      'Balancing Japanese technical precision with quiet monochrome restraint, the Kinetic Mesh Chrome wraps a sculpted off-white foam chassis in silver synthetic arcs that stabilize midfoot flex without adding weight.',
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10],
    colorways: [
      {
        name: 'Bone',
        hex: '#EAEAE4',
        image: STUDIO_MEDIA.adidasRunner,
        secondaryImage: STUDIO_MEDIA.nbLifestyle,
        objectPosition: 'center center',
      },
      {
        name: 'Stone Grey',
        hex: '#858585',
        image: STUDIO_MEDIA.nbLifestyle,
        secondaryImage: STUDIO_MEDIA.adidasRunner,
        objectPosition: 'center center',
      },
    ],
    gallery: [
      { url: STUDIO_MEDIA.adidasRunner, label: 'Studio Profile', objectPosition: 'center center' },
      { url: STUDIO_MEDIA.nbLifestyle, label: 'Alternate Texture', objectPosition: 'center center' },
      { url: STUDIO_MEDIA.angleShowcase, label: 'Sole Detail', objectPosition: 'center center' },
    ],
    specs: [
      { label: 'Upper', value: 'Breathable open-gauge knit & chrome film' },
      { label: 'Midsole', value: 'Segmented impact absorption core' },
      { label: 'Arch Support', value: 'Neutral to mild guidance' },
      { label: 'Weight', value: '240 g (US 8)' },
    ],
    reviews: [
      {
        id: 'r7',
        author: 'Maya Lin',
        location: 'Singapore',
        date: 'December 2026',
        rating: 4,
        title: 'Airy and sleek for warm climates',
        body: 'Extremely breathable upper and refined proportions. Runs true to size.',
        verifiedSize: 'US 7.5',
      },
    ],
  },
  {
    id: 'nike-obsidian-stride-07',
    slug: 'nike-obsidian-stride-low',
    sku: 'NK-2615-CH',
    name: 'Obsidian Stride Low',
    brand: 'Nike',
    price: 205,
    tag: 'NEW',
    isNewArrival: true,
    popularity: 87,
    releasedAt: '2026-12-08',
    gender: 'Men',
    category: 'Lifestyle',
    inStock: true,
    stockCount: 12,
    shortDescription: 'Brutalist street runner built in matte obsidian leather and bone foam.',
    description:
      'Designed for sharp daily uniforms, the Obsidian Stride Low strips away unnecessary paneling. A matte black toe box meets a clean beveled ivory sole for an understated architectural stance.',
    sizes: [8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
    colorways: [
      {
        name: 'Obsidian',
        hex: '#181818',
        image: STUDIO_MEDIA.brandStory,
        secondaryImage: STUDIO_MEDIA.heroCampaign,
        objectPosition: 'center bottom',
      },
      {
        name: 'Volt Lime',
        hex: '#D6FF35',
        image: STUDIO_MEDIA.heroCampaign,
        secondaryImage: STUDIO_MEDIA.brandStory,
        objectPosition: 'right center',
      },
    ],
    gallery: [
      { url: STUDIO_MEDIA.brandStory, label: 'Street Campaign View', objectPosition: 'center bottom' },
      { url: STUDIO_MEDIA.heroCampaign, label: 'Floating Studio Angle', objectPosition: 'right center' },
      { url: STUDIO_MEDIA.angleShowcase, label: 'Tread Study', objectPosition: 'center center' },
    ],
    specs: [
      { label: 'Upper', value: 'Matte calf-grain synthetic & ballistic nylon' },
      { label: 'Midsole', value: 'Beveled compression-molded EVA' },
      { label: 'Fit', value: 'Tailored low-collar fit' },
      { label: 'Weight', value: '272 g (US 9)' },
    ],
    reviews: [
      {
        id: 'r8',
        author: 'Henrik Solberg',
        location: 'Oslo',
        date: 'December 2026',
        rating: 5,
        title: 'Minimal silhouette done properly',
        body: 'Zero flashy logos, sharp toe profile, and great contrast between the matte black upper and off-white sole.',
        verifiedSize: 'US 11',
      },
    ],
  },
  {
    id: 'jordan-slate-high-08',
    slug: 'jordan-studio-high-slate',
    sku: 'JD-8522-CH',
    name: 'Studio High Slate',
    brand: 'Jordan',
    price: 230,
    tag: 'LIMITED',
    isNewArrival: true,
    popularity: 92,
    releasedAt: '2026-12-01',
    gender: 'Unisex',
    category: 'Basketball',
    inStock: true,
    stockCount: 5,
    shortDescription: 'Limited monochrome high-top finished on raw honed basalt proportions.',
    description:
      'A limited archival release pairing chalk tumbled leather quarters with darkened charcoal suede eyestays and muted slate rubber tooling. Individually numbered on the interior tongue tag.',
    sizes: [7, 8, 9, 9.5, 10, 11, 12],
    colorways: [
      {
        name: 'Charcoal',
        hex: '#3A3A3A',
        image: STUDIO_MEDIA.jordanRetro,
        secondaryImage: STUDIO_MEDIA.angleShowcase,
        objectPosition: 'center center',
      },
      {
        name: 'Bone',
        hex: '#EAEAE4',
        image: STUDIO_MEDIA.adidasRunner,
        secondaryImage: STUDIO_MEDIA.jordanRetro,
        objectPosition: 'center center',
      },
    ],
    gallery: [
      { url: STUDIO_MEDIA.jordanRetro, label: 'Primary Studio Angle', objectPosition: 'center center' },
      { url: STUDIO_MEDIA.angleShowcase, label: 'Heel & Sole Detail', objectPosition: 'center center' },
    ],
    specs: [
      { label: 'Edition', value: 'Limited seasonal allocation' },
      { label: 'Upper', value: 'Heavyweight tumbled leather & suede' },
      { label: 'Outsole', value: 'Slate grey solid rubber' },
    ],
    reviews: [
      {
        id: 'r9',
        author: 'David Chen',
        location: 'Toronto',
        date: 'December 2026',
        rating: 5,
        title: 'Collector grade finish',
        body: 'Everything from the stitch density to the matte lace tips feels considered. Glad I picked up a pair before it sold out.',
        verifiedSize: 'US 9',
      },
    ],
  },
  {
    id: 'adidas-nomad-axis-09',
    slug: 'adidas-nomad-axis-pro',
    sku: 'AD-4150-OB',
    name: 'Nomad Axis Pro',
    brand: 'Adidas',
    price: 255,
    popularity: 85,
    releasedAt: '2026-10-30',
    gender: 'Men',
    category: 'Performance',
    inStock: true,
    stockCount: 7,
    shortDescription: 'Suspended multi-chamber runner engineered for explosive street cadence.',
    description:
      'Constructed with dual air chambers nested inside an aggressive sculpted midsole frame, the Nomad Axis Pro turns impact energy into crisp forward glide across concrete corridors.',
    sizes: [8.5, 9, 9.5, 10, 10.5, 11, 12],
    colorways: [
      {
        name: 'Obsidian',
        hex: '#181818',
        image: STUDIO_MEDIA.heroCampaign,
        secondaryImage: STUDIO_MEDIA.angleShowcase,
        objectPosition: 'right center',
      },
    ],
    gallery: [
      { url: STUDIO_MEDIA.heroCampaign, label: 'Hero Angle', objectPosition: 'right center' },
      { url: STUDIO_MEDIA.angleShowcase, label: 'Undersole Matrix', objectPosition: 'center center' },
    ],
    specs: [
      { label: 'Upper', value: 'Seamless high-tensile knit' },
      { label: 'Midsole', value: 'Hollowed chassis with dual energy pods' },
      { label: 'Weight', value: '264 g (US 9)' },
    ],
    reviews: [],
  },
  {
    id: 'nb-concrete-990-10',
    slug: 'new-balance-concrete-990-v4',
    sku: 'NB-9904-GR',
    name: 'Concrete 990 V4',
    brand: 'New Balance',
    price: 200,
    popularity: 88,
    releasedAt: '2026-10-22',
    gender: 'Women',
    category: 'Lifestyle',
    inStock: true,
    stockCount: 15,
    shortDescription: 'Tactile grey suede layers finished over a subtle speckled midsole.',
    description:
      'Drawing directly from raw gallery concrete, the Concrete 990 V4 blends cool granite mesh with muted charcoal suede panels for an understated daily staple.',
    sizes: [7, 7.5, 8, 8.5, 9, 9.5],
    colorways: [
      {
        name: 'Stone Grey',
        hex: '#858585',
        image: STUDIO_MEDIA.nbLifestyle,
        secondaryImage: STUDIO_MEDIA.brandStory,
        objectPosition: 'center center',
      },
    ],
    gallery: [
      { url: STUDIO_MEDIA.nbLifestyle, label: 'Concrete Profile', objectPosition: 'center center' },
      { url: STUDIO_MEDIA.brandStory, label: 'Editorial', objectPosition: 'center bottom' },
    ],
    specs: [
      { label: 'Upper', value: 'Suede & open mesh' },
      { label: 'Sole', value: 'Speckled stability core' },
      { label: 'Fit', value: 'True to size' },
    ],
    reviews: [],
  },
  {
    id: 'puma-drift-chalk-11',
    slug: 'puma-drift-chalk-aero',
    sku: 'PM-7044-BN',
    name: 'Drift Chalk Aero',
    brand: 'Puma',
    price: 165,
    originalPrice: 190,
    popularity: 82,
    releasedAt: '2026-11-05',
    gender: 'Women',
    category: 'Running',
    inStock: true,
    stockCount: 19,
    shortDescription: 'Minimalist warm chalk knit runner tuned for smooth daily miles.',
    description:
      'Weightless and crisp, the Drift Chalk Aero pairs tonal silver side ribs with a contoured foam base for quiet versatility from track warmups to weekend travel.',
    sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10],
    colorways: [
      {
        name: 'Bone',
        hex: '#EAEAE4',
        image: STUDIO_MEDIA.adidasRunner,
        secondaryImage: STUDIO_MEDIA.nbLifestyle,
        objectPosition: 'center center',
      },
    ],
    gallery: [
      { url: STUDIO_MEDIA.adidasRunner, label: 'Chalk Profile', objectPosition: 'center center' },
      { url: STUDIO_MEDIA.nbLifestyle, label: 'Studio Alternate', objectPosition: 'center center' },
    ],
    specs: [
      { label: 'Upper', value: 'Seamless breathable knit' },
      { label: 'Weight', value: '218 g (US 8)' },
      { label: 'Drop', value: '6 mm' },
    ],
    reviews: [],
  },
  {
    id: 'asics-monolith-trail-12',
    slug: 'asics-monolith-carbon-trail',
    sku: 'AS-3112-OB',
    name: 'Monolith Carbon Trail',
    brand: 'Asics',
    price: 210,
    popularity: 84,
    releasedAt: '2026-11-12',
    gender: 'Unisex',
    category: 'Performance',
    inStock: false,
    stockCount: 0,
    shortDescription: 'Rugged architectural traction meets matte obsidian woven mesh.',
    description:
      'Built for unpredictable terrain and urban concrete alike, the Monolith Carbon Trail wraps deep lugged outsole pods around a lime-accented stability shank.',
    sizes: [8, 8.5, 9, 9.5, 10, 11],
    colorways: [
      {
        name: 'Obsidian',
        hex: '#181818',
        image: STUDIO_MEDIA.angleShowcase,
        secondaryImage: STUDIO_MEDIA.nbLifestyle,
        objectPosition: 'center center',
      },
    ],
    gallery: [
      { url: STUDIO_MEDIA.angleShowcase, label: 'Carbon Tread Macro', objectPosition: 'center center' },
      { url: STUDIO_MEDIA.nbLifestyle, label: 'Material Pairing', objectPosition: 'center center' },
    ],
    specs: [
      { label: 'Upper', value: 'Abrasion-resistant woven mesh' },
      { label: 'Outsole', value: 'Multi-directional carbon shank lug system' },
      { label: 'Status', value: 'Restocking early next month' },
    ],
    reviews: [],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, count = 3): Product[] {
  return PRODUCTS.filter(
    (p) => p.id !== product.id && (p.brand === product.brand || p.category === product.category)
  ).slice(0, count);
}

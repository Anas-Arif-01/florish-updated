import { CLIENT_IMAGES } from '@/data/client-images';

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  category:
    | 'flooring'
    | 'wall-coverings'
    | 'ceiling'
    | 'window-coverings'
    | 'doors'
    | 'glass-paper';
  subCategory: string;
  specs: {
    origin?: string;
    thickness?: string[];
    finishes?: string[];
    style?: string;
    color?: string;
    material?: string;
    dimensions?: string[];
    types?: string[];
    typesLabel?: string;
    finish?: string;
    warranty?: string;
    installation?: string;
  };
  features: string[];
  applications: string[];
  image: string;
  gallery?: string[];
}

const dec16Image = (number: string) =>
  `/images/dec16-catalog/IMG-20261216-WA${number}.jpg`;
const dec16Gallery = (...numbers: string[]) => numbers.map(dec16Image);
const catalogPageGallery = (prefix: string, count: number) =>
  Array.from(
    { length: count },
    (_, index) => `/images/dec16-catalog/${prefix}-page-${index + 1}.jpg`
  );

const LOCAL_IMAGES = {
  dec14: {
    spcFloor: '/images/dec14-flooring/IMG_1133.jpg',
    chineseEirLaminate: [
      '/images/dec14-flooring/IMG_1134.jpg',
      '/images/dec14-flooring/IMG_1111.jpg',
      '/images/dec14-flooring/IMG_1112.jpg',
      '/images/dec14-flooring/IMG_1113.jpg',
      '/images/dec14-flooring/IMG_1114.jpg',
      '/images/dec14-flooring/WhatsApp Image 2026-12-13 at 3.19.06 PM.jpeg',
    ],
    turkishWoodenFloor: '/images/dec14-flooring/WhatsApp Image 2026-12-13 at 3.16.00 PM.jpeg',
    turkishWoodenFloorGallery: [
      '/images/dec14-flooring/WhatsApp Image 2026-12-13 at 3.16.00 PM.jpeg',
      '/images/dec14-flooring/IMG_1118.jpg',
      '/images/dec14-flooring/IMG_1115.jpg',
    ],
    malaysianWoodenFloor: '/images/dec14-flooring/WhatsApp Image 2026-12-13 at 3.17.06 PM.jpeg',
    germanLaminate: [
      '/images/dec14-flooring/IMG_1124.jpg',
      ...dec16Gallery('0053', '0055', '0057'),
    ],
    kronoswissLaminate: ['/images/dec14-flooring/IMG_1125.jpg'],
    turkishLaminate: [
      '/images/dec14-flooring/IMG_1118.jpg',
      '/images/dec14-flooring/IMG_1122.jpg',
    ],
  },
  chineseUGroove: [
    'chinese-12-2-u-groove-1.jpeg',
    'chinese-12-2-u-groove-2.jpeg',
    'chinese-12-2-u-groove-3.jpeg',
    'chinese-12-2-u-groove-4.jpeg',
    'chinese-12-2-u-groove-5.jpeg',
    'chinese-12-2-u-groove-6.jpeg',
    'chinese-12-2-u-groove-7.jpeg',
  ].map((file) => `/images/products/flooring/${file}`),
  chineseSquareEdge: [
    ...[
      'chinese-square-edge-1.jpeg',
      'chinese-square-edge-2.jpeg',
      'chinese-square-edge-3.jpeg',
      'chinese-square-edge-4.jpeg',
      'chinese-square-edge-5.jpeg',
      'chinese-square-edge-6.jpeg',
      'chinese-square-edge-7.jpeg',
      'chinese-square-edge-8.jpeg',
    ].map((file) => `/images/products/flooring/${file}`),
    ...dec16Gallery('0061', '0063', '0064', '0065', '0066', '0069'),
  ],
  decking: [
    'decking-flooring-1.jpeg',
    'decking-flooring-2.jpeg',
    'decking-flooring-3.jpeg',
    'decking-flooring-4.jpeg',
    'decking-flooring-5.jpeg',
    'decking-flooring-6.jpeg',
  ].map((file) => `/images/products/flooring/${file}`),
  wallCoverings: [
    '/images/products/wall-coverings/wall-covering-18.jpeg',
    '/images/products/wall-coverings/wall-covering-19.jpeg',
    '/images/products/wall-coverings/wall-covering-21.jpeg',
    '/images/products/wall-coverings/wall-covering-22.jpeg',
    '/images/products/wall-coverings/wall-covering-23.jpeg',
    '/images/products/wall-coverings/wall-covering-24.jpeg',
    '/images/products/wall-coverings/wall-covering-26.jpeg',
  ],
  carpetTile: '/images/products/flooring/carpet-tile-office.jpg',
  wallPanels: [
    '/images/products/wall-coverings/ivory-panel-1.jpeg',
    '/images/products/wall-coverings/ivory-panel-2.jpeg',
    '/images/products/wall-coverings/ivory-panel-3.jpeg',
    '/images/products/wall-coverings/beige-panel-1.jpeg',
    '/images/products/wall-coverings/charcoal-panel-1.jpeg',
    '/images/products/wall-coverings/charcoal-panel-2.jpeg',
    '/images/products/wall-coverings/stone-panel-1.jpeg',
    '/images/products/wall-coverings/stone-panel-2.jpeg',
    '/images/products/wall-coverings/walnut-panel-1.jpeg',
    '/images/products/wall-coverings/white-panel-1.jpeg',
    '/images/products/wall-coverings/white-panel-2.jpeg',
  ],
  vinylFloor: '/images/products/flooring/vinyl-floor-tiles.jpg',
  spcFloor: '/images/products/flooring/spc-flooring-interior.jpg',
  artificialGrass: '/images/products/flooring/artificial-grass.jpg',
  pvcFoldingDoors: [
    '/images/products/doors/pvc-folding-door.jpg',
  ],
  glassPaper: '/images/products/glass-paper-frosted.jpg',
  gymFlooring: '/images/products/flooring/gym-rubber-floor.jpg',
  woodenDoor: CLIENT_IMAGES.woodenDoor,
  aluminiumSlidingDoors: [
    '/images/products/doors/aluminium-sliding-1.jpeg',
  ],
};

const BASE_PRODUCTS: Product[] = [
  // --- FLOORING ---
  {
    id: 'general-wooden-flooring',
    slug: 'general-wooden-flooring',
    title: 'General Wooden Flooring',
    description: 'A versatile natural wooden flooring option with warm grain and a timeless finish for residential and commercial interiors.',
    category: 'flooring',
    subCategory: 'Solid Wood Floor',
    specs: { 
      material: 'Natural Wood',
      warranty: '5 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Natural Wood Grain', 'Durable Finish', 'Warm Appearance', 'Professional Installation'],
    applications: ['Living Rooms', 'Bedrooms', 'Offices', 'Commercial Spaces'],
    image: CLIENT_IMAGES.woodenFlooring
  },
  {
    id: 'solid-wood-kasai',
    slug: 'solid-wood-kasai',
    title: 'Kasai Solid Wood Flooring',
    description: 'Authentic Kasai wood flooring bringing African elegance to your interiors. Known for its rich color and exceptional strength, ideal for premium residential projects.',
    category: 'flooring',
    subCategory: 'Solid Wood Floor',
    specs: { 
      material: 'Natural Solid Wood', 
      origin: 'Kasai Wood',
      warranty: '5 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Premium Quality', 'Rich Natural Color', 'Excellent Grain Pattern', 'Scratch Resistant'],
    applications: ['Luxury Homes', 'Villas', 'High-End Offices', 'Hotels'],
    image: CLIENT_IMAGES.kasaiFlooring,
    gallery: [CLIENT_IMAGES.kasaiFlooring]
  },
  {
    id: 'solid-wood-okan',
    slug: 'solid-wood-okan',
    title: 'Okan Solid Wood Flooring',
    description: 'Okan solid wood flooring for interior spaces. Contact us for current finishes, specifications, and availability.',
    category: 'flooring',
    subCategory: 'Solid Wood Floor',
    specs: {
      material: 'Solid Wood',
    },
    features: [],
    applications: [],
    image: '/images/category-covers/hardwood-detail.jpg'
  },
  {
    id: 'solid-wood-oak',
    slug: 'solid-wood-oak',
    title: 'Oak Solid Wood Flooring',
    description: 'Classic and timeless oak wood flooring combining natural grain with a durable, refined finish for residential interiors.',
    category: 'flooring',
    subCategory: 'Solid Wood Floor',
    specs: { 
      material: 'Natural Solid Wood', 
      origin: 'Oak Wood',
      warranty: '5 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Time-Tested Quality', 'Natural Beauty', 'High Hardness', 'Versatile Design'],
    applications: ['Residential Spaces', 'Traditional Homes', 'Libraries', 'Study Rooms'],
    image: CLIENT_IMAGES.oakFlooring[0],
    gallery: CLIENT_IMAGES.oakFlooring
  },
  {
    id: 'german-laminate-flooring',
    slug: 'german-laminate-flooring',
    title: 'German Laminate Flooring',
    description: 'Premium German-made laminate flooring with durable construction and an authentic wood appearance.',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: { 
      origin: 'Germany', 
      material: 'HDF Laminate',
      finishes: ['Wood Grain Finish'],
      warranty: '10 Years',
      installation: 'Professional Installation Available'
    },
    features: ['German Engineering', 'High Durability', 'Authentic Look', 'Eco-Friendly'],
    applications: ['Premium Homes', 'Office Buildings', 'Retail Spaces', 'Restaurants'],
    image: LOCAL_IMAGES.dec14.germanLaminate[0],
    gallery: [
      ...LOCAL_IMAGES.dec14.germanLaminate,
      ...catalogPageGallery('parador-german', 12)
    ]
  },
  {
    id: 'turkish-laminate-flooring',
    slug: 'turkish-laminate-flooring',
    title: 'Turkish Laminate Flooring',
    description: 'Premium Turkish laminate flooring with a realistic wood-look finish, dependable durability, and a refined aesthetic suited to contemporary residential and commercial interiors.',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: { 
      origin: 'Turkey', 
      material: 'HDF Laminate',
      finishes: ['Wood Grain Finish', 'Natural Oak Look', 'Modern Timber Look'],
      warranty: '7 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Realistic Wood Finish', 'Excellent Quality', 'Durable Construction', 'Easy to Maintain'],
    applications: ['Living Rooms', 'Bedrooms', 'Offices', 'Retail Spaces', 'Hospitality Interiors'],
    image: LOCAL_IMAGES.dec14.turkishLaminate[0],
    gallery: LOCAL_IMAGES.dec14.turkishLaminate
  },
  {
    id: 'krono-swiss-laminate-flooring',
    slug: 'krono-swiss-laminate-flooring',
    title: 'Krono Swiss Laminate Flooring',
    description: 'Luxury Swiss laminate flooring combining refined detailing, durable construction, and elegant timber-inspired aesthetics for premium residential and commercial projects.',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: { 
      origin: 'Switzerland', 
      material: 'HDF High Density Laminate',
      finishes: ['Timber Look', 'Natural Grain', 'Premium Finish'],
      warranty: '15 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Swiss Quality', 'Innovative Design', 'Superior Durability', 'Luxury Appeal'],
    applications: ['Premium Villas', 'Executive Offices', 'Luxury Hotels', 'High-End Retail'],
    image: LOCAL_IMAGES.dec14.kronoswissLaminate[0],
    gallery: [
      ...LOCAL_IMAGES.dec14.kronoswissLaminate,
      ...catalogPageGallery('krono-swiss', 12)
    ]
  },
  {
    id: '12mm-semi-gloss-laminate-flooring',
    slug: '12mm-semi-gloss-laminate-flooring',
    title: '12mm Semi-Gloss Laminate Flooring',
    description: 'A dedicated collection of 12mm semi-gloss laminate planks in a range of timber-inspired finishes.',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: {
      thickness: ['12mm'],
      finishes: ['Semi-Gloss Finish'],
      material: 'HDF Laminate',
      installation: 'Professional Installation Available'
    },
    features: ['12mm Plank', 'Semi-Gloss Finish', 'Wood Grain Appearance', 'Easy Maintenance'],
    applications: ['Homes', 'Offices', 'Retail Spaces'],
    image: '/images/dec14-flooring/IMG_1137.jpg',
    gallery: [
      '/images/dec14-flooring/IMG_1137.jpg',
      '/images/dec14-flooring/IMG_1138.jpg',
      '/images/dec14-flooring/IMG_1139.jpg',
      '/images/dec14-flooring/IMG_1140.jpg',
      '/images/dec14-flooring/IMG_1141.jpg',
      '/images/dec14-flooring/IMG_1142.jpg',
      '/images/dec14-flooring/IMG_1143.jpg',
      '/images/dec14-flooring/IMG_1144.jpg',
      '/images/dec14-flooring/IMG_1145.jpg',
      '/images/dec14-flooring/IMG_1146.jpg',
      '/images/dec14-flooring/IMG_1147.jpg',
      '/images/dec14-flooring/IMG_1148.jpg',
    ]
  },
  {
    id: 'spc-flooring-collection',
    slug: 'spc-flooring-collection',
    title: 'SPC Stone Polymer Flooring',
    description: 'A wood-look SPC rigid-plank flooring collection. Ask us to confirm the current finishes and specifications from available samples.',
    category: 'flooring',
    subCategory: 'SPC Flooring',
    specs: { 
      material: 'Stone Plastic Composite', 
      types: ['Standard Plank', 'Herringbone SPC', 'Interlocking Planks'],
      warranty: '10 Years',
      installation: 'Professional Installation Available'
    },
    features: ['100% Waterproof', 'Rigid Structure', 'Easy Installation', 'UV Resistant', 'Low Maintenance'],
    applications: ['Kitchens', 'Bathrooms', 'Swimming Pools', 'Wet Areas', 'Commercial Kitchens'],
    image: LOCAL_IMAGES.dec14.spcFloor,
    gallery: [LOCAL_IMAGES.dec14.spcFloor]
  },
  {
    id: 'vinyl-flooring-collection',
    slug: 'vinyl-flooring-collection',
    title: 'Vinyl Flooring Collection',
    description: 'A photograph of installed vinyl flooring tiles. Ask us to confirm current colors, dimensions, and finish options from available samples.',
    category: 'flooring',
    subCategory: 'Vinyl Flooring',
    specs: { 
      types: ['Roll Vinyl Flooring', 'Luxury Vinyl Flooring', 'Anti-Slip Vinyl'],
      warranty: '3-5 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Resilient Surface', 'Easy to Clean', 'Comfortable Underfoot', 'Anti-Slip Options'],
    applications: ['Bedrooms', 'Living Rooms', 'Offices', 'Schools', 'Healthcare Facilities', 'Commercial Lobbies'],
    image: LOCAL_IMAGES.vinylFloor
  },
  {
    id: 'grass-carpet',
    slug: 'grass-carpet',
    title: 'Artificial Grass',
    description: 'A genuine artificial-turf reference photo. Ask us for current product samples, specifications, and availability.',
    category: 'flooring',
    subCategory: 'Artificial Grass',
    specs: {
      material: 'Synthetic Grass Carpet',
      thickness: ['10mm', '20mm', '30mm', '40mm', '50mm'],
      finish: 'Natural Green Finish',
      warranty: '2-3 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Natural Green Look', 'Soft and Comfortable Surface', 'Weather Resistant', 'Low Maintenance'],
    applications: ['Balconies', 'Terraces', 'Garden Areas', 'Indoor Accent Spaces', 'Commercial Lounge Areas'],
    image: LOCAL_IMAGES.artificialGrass
  },
  {
    id: 'carpet-tile-flooring',
    slug: 'carpet-tile-flooring',
    title: 'Carpet Tile Flooring Collection',
    description: 'A reference photo of carpet tiles in a commercial interior. Ask us about current tile colors, patterns, and specifications.',
    category: 'flooring',
    subCategory: 'Carpet Tile',
    specs: {
      material: 'Carpet Tile',
      installation: 'Professional Installation Available',
    },
    features: ['Modular Format', 'Comfort Underfoot', 'Easy Maintenance', 'Replaceable Tiles'],
    applications: ['Offices', 'Meeting Rooms', 'Commercial Interiors'],
    image: LOCAL_IMAGES.carpetTile,
  },
  {
    id: 'glass-paper',
    slug: 'glass-paper',
    title: 'Glass Paper',
    description: 'Decorative glass paper finishes for adding visual interest or privacy to interior glass surfaces. Choose from decorative and privacy options to suit your space.',
    category: 'wall-coverings',
    subCategory: 'Glass Paper',
    specs: {
      material: 'Decorative glass paper',
      types: ['Decorative', 'Privacy'],
      typesLabel: 'Available Types / Finishes',
      finish: 'Glossy appearance'
    },
    features: ['Decorative Finish Options', 'Privacy Option Available', 'Smooth Glossy Appearance', 'Suitable for Interior Glass Surfaces'],
    applications: ['Windows', 'Glass Doors', 'Office Partitions', 'Retail Displays'],
    image: LOCAL_IMAGES.glassPaper
  },
  {
    id: 'gym-decking-flooring',
    slug: 'gym-decking-flooring',
    title: 'Gym & Outdoor Decking Flooring',
    description: 'Reference photos of rubberized outdoor flooring and decking. Ask us to confirm current gym and outdoor options, finishes, and specifications.',
    category: 'flooring',
    subCategory: 'Specialty Flooring',
    specs: { 
      types: ['Gym Flooring', 'Decking Flooring', 'Outdoor Composite Deck'],
      warranty: '5-7 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Impact Resistant', 'Weather Resistant', 'Safety Features', 'Professional Grade'],
    applications: ['Fitness Centers', 'Sports Facilities', 'Outdoor Decks', 'Playgrounds', 'Commercial Kitchens'],
    image: LOCAL_IMAGES.gymFlooring,
    gallery: [LOCAL_IMAGES.gymFlooring, ...LOCAL_IMAGES.decking]
  },
  {
    id: 'american-tile-gym-flooring',
    slug: 'american-tile-gym-flooring',
    title: 'American Tile',
    description: 'Interlocking American-style gym flooring tiles for workout spaces and training areas.',
    category: 'flooring',
    subCategory: 'American Tile',
    specs: {
      material: 'Rubber Gym Tile',
      installation: 'Professional Installation Available'
    },
    features: ['Impact Absorbing', 'Interlocking Tile Format', 'Durable Surface'],
    applications: ['Gyms', 'Fitness Studios', 'Training Areas'],
    image: dec16Image('0079'),
    gallery: dec16Gallery('0079', '0081', '0083', '0091', '0093', '0095')
  },
  {
    id: 'roll-gym-flooring',
    slug: 'roll-gym-flooring',
    title: 'Roll Gym Floor',
    description: 'Roll-format gym flooring for continuous coverage in fitness and training spaces.',
    category: 'flooring',
    subCategory: 'Roll Gym Floor',
    specs: {
      material: 'Rubber Gym Flooring',
      installation: 'Professional Installation Available'
    },
    features: ['Continuous Roll Format', 'Impact Absorbing', 'Durable Surface'],
    applications: ['Gyms', 'Fitness Studios', 'Training Areas'],
    image: dec16Image('0085'),
    gallery: dec16Gallery('0085', '0087', '0089')
  },
  {
    id: 'chinese-u-groove-laminate',
    slug: 'chinese-u-groove-laminate',
    title: 'Chinese U-Groove Laminate Flooring',
    description: 'Chinese 12+2mm U-groove laminate planks with a wide 5 x 48 inch format, practical durability, and a clean timber look for modern interiors.',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: {
      origin: 'China',
      thickness: ['12+2mm'],
      finishes: ['U-Groove Plank'],
      material: 'HDF Laminate',
      installation: 'Professional Installation Available'
    },
    features: ['Wide Plank Format', 'Durable Surface', 'Wood Grain Finish', 'Easy Maintenance'],
    applications: ['Apartments', 'Living Rooms', 'Bedrooms', 'Office Interiors'],
    image: LOCAL_IMAGES.chineseUGroove[0],
    gallery: LOCAL_IMAGES.chineseUGroove
  },
  {
    id: 'chinese-square-edge-laminate',
    slug: 'chinese-square-edge-laminate',
    title: 'Chinese Square Edge Economy Laminate',
    description: 'An economical Chinese square-edge laminate collection offering versatile wood tones and dependable performance for residential and commercial projects.',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: {
      origin: 'China',
      thickness: ['8mm', '10mm', '12mm'],
      finishes: ['Square Edge', 'Wood Grain'],
      material: 'HDF Laminate',
      installation: 'Professional Installation Available'
    },
    features: ['Value Focused', 'Multiple Wood Tones', 'Scratch Resistant', 'Easy Maintenance'],
    applications: ['Apartments', 'Rental Properties', 'Offices', 'Retail Spaces'],
    image: LOCAL_IMAGES.chineseSquareEdge[0],
    gallery: LOCAL_IMAGES.chineseSquareEdge
  },
  {
    id: 'eir-surface-hdf-laminate',
    slug: 'eir-surface-hdf-laminate',
    title: 'Chinese EIR Laminate Floor',
    description: 'Chinese EIR surface HDF laminate flooring with a tactile embossed grain and V-groove profile that brings a refined natural-wood character to contemporary spaces.',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: {
      origin: 'China',
      thickness: ['8mm'],
      finishes: ['EIR Surface', 'V-Groove'],
      material: 'HDF Laminate',
      installation: 'Professional Installation Available'
    },
    features: ['Embossed Grain', 'Natural Wood Appearance', 'Durable Surface', 'Low Maintenance'],
    applications: ['Premium Homes', 'Executive Offices', 'Hotels', 'Showrooms'],
    image: LOCAL_IMAGES.dec14.chineseEirLaminate[0],
    gallery: [...LOCAL_IMAGES.dec14.chineseEirLaminate, dec16Image('0084')]
  },
  {
    id: 'turkish-wooden-flooring',
    slug: 'turkish-wooden-flooring',
    title: 'Turkish Wooden Flooring',
    description: 'Premium Turkish wooden flooring with expressive plank patterns and a refined finish for projects that call for authentic timber warmth.',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: {
      origin: 'Turkey',
      material: 'Engineered Wood',
      finishes: ['Natural Timber Finish'],
      installation: 'Professional Installation Available'
    },
    features: ['Authentic Timber Look', 'Elegant Grain', 'Durable Construction', 'Versatile Styling'],
    applications: ['Villas', 'Dining Rooms', 'Office Interiors', 'Hotels'],
    image: LOCAL_IMAGES.dec14.turkishWoodenFloor,
    gallery: [
      ...LOCAL_IMAGES.dec14.turkishWoodenFloorGallery,
      ...dec16Gallery('0073', '0075', '0077', '0092', '0094', '0099')
    ]
  },
  {
    id: 'chinese-8mm-herringbone-floor',
    slug: 'chinese-8mm-herringbone-floor',
    title: 'Chinese 8mm Herringbone Floor',
    description: 'Chinese 8mm herringbone flooring in a selection of natural wood-inspired colors.',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: {
      origin: 'China',
      thickness: ['8mm'],
      finishes: ['Maple', 'Grey', 'Mahogany Brown', 'Rosewood', 'Dark Walnut', 'Charcoal'],
      material: 'HDF Laminate',
      installation: 'Professional Installation Available'
    },
    features: ['Herringbone Pattern', 'Wood-Inspired Finishes', 'Durable Surface'],
    applications: ['Homes', 'Apartments', 'Office Interiors'],
    image: dec16Image('0067'),
    gallery: dec16Gallery('0067', '0068', '0070', '0071', '0072', '0076', '0082', '0086', '0096')
  },
  {
    id: '3d-chinese-floor',
    slug: '3d-chinese-floor',
    title: '3-D Chinese Floor',
    description: 'A Chinese flooring collection with dimensional, geometric wood-look patterns.',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: {
      origin: 'China',
      material: 'Laminate Flooring',
      installation: 'Professional Installation Available'
    },
    features: ['Dimensional Pattern', 'Decorative Surface', 'Wood-Inspired Finish'],
    applications: ['Living Rooms', 'Bedrooms', 'Feature Areas'],
    image: dec16Image('0080'),
    gallery: dec16Gallery('0080', '0088')
  },
  {
    id: 'floor-skirtings',
    slug: 'floor-skirtings',
    title: 'Skirting',
    description: 'Decorative floor skirting profiles for a finished transition between flooring and walls.',
    category: 'flooring',
    subCategory: 'Skirting',
    specs: {
      material: 'Floor Skirting',
      finishes: ['White', 'Wood Look'],
      installation: 'Professional Installation Available'
    },
    features: ['Protective Wall Edge', 'Decorative Profile', 'Coordinated Finishes'],
    applications: ['Residential Interiors', 'Commercial Interiors'],
    image: dec16Image('0044'),
    gallery: dec16Gallery('0044', '0045', '0046')
  },
  {
    id: 'pvc-floor-skirting',
    slug: 'pvc-floor-skirting',
    title: 'PVC Skirting',
    description: 'PVC floor skirting profiles in multiple wood-look color options.',
    category: 'flooring',
    subCategory: 'PVC Skirting',
    specs: {
      material: 'PVC',
      installation: 'Professional Installation Available'
    },
    features: ['Moisture Resistant', 'Multiple Color Options', 'Easy to Maintain'],
    applications: ['Homes', 'Offices', 'Commercial Interiors'],
    image: dec16Image('0047'),
    gallery: [dec16Image('0047')]
  },
  {
    id: 'aluminium-tee-and-reducer',
    slug: 'aluminium-tee-and-reducer',
    title: 'Aluminium Tee & Reducer',
    description: 'Aluminium transition profiles for joining flooring surfaces and finishing level changes.',
    category: 'flooring',
    subCategory: 'Aluminium Tee & Reducer',
    specs: {
      material: 'Aluminium',
      installation: 'Professional Installation Available'
    },
    features: ['Durable Metal Profile', 'Clean Floor Transitions', 'Multiple Profile Styles'],
    applications: ['Residential Flooring', 'Commercial Flooring'],
    image: dec16Image('0048'),
    gallery: dec16Gallery('0048', '0049', '0050', '0051', '0052')
  },
  {
    id: 'hdf-pvc-reducers-and-moldings',
    slug: 'hdf-pvc-reducers-and-moldings',
    title: 'Reducers & Profiles',
    description: 'Flooring reducers and molding profiles for tidy edges and transitions between floor surfaces.',
    category: 'flooring',
    subCategory: 'Reducers & Profiles',
    specs: {
      types: ['HDF Reducer', 'PVC Reducer', 'PVC L-Profile', 'HDF Tee Molding', 'PVC Tee Molding'],
      installation: 'Professional Installation Available'
    },
    features: ['Multiple Transition Profiles', 'Floor Edge Finishing', 'Coordinated Wood-Look Options'],
    applications: ['Residential Flooring', 'Commercial Flooring'],
    image: '/images/products/accessories/flooring-reducer.jpg',
    gallery: dec16Gallery('0037', '0038', '0039', '0040', '0041')
  },
  {
    id: 'malaysian-wooden-floor',
    slug: 'malaysian-wooden-floor',
    title: 'Malaysian Wooden Flooring',
    description: 'Malaysian wooden flooring selected for warm natural character and refined grain, now featuring the AC4 Series laminate collection for residential and hospitality interiors.',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: {
      origin: 'Malaysia',
      material: 'Engineered Wood',
      finishes: ['Natural Wood Grain'],
      installation: 'Professional Installation Available'
    },
    features: ['Warm Natural Character', 'Refined Grain', 'Elegant Finish', 'Professional Installation'],
    applications: ['Living Rooms', 'Bedrooms', 'Boutique Hotels', 'Luxury Homes'],
    image: LOCAL_IMAGES.dec14.malaysianWoodenFloor,
    gallery: [
      LOCAL_IMAGES.dec14.malaysianWoodenFloor,
      ...catalogPageGallery('malaysian-ac4', 8)
    ]
  },
  {
    id: 'decking-flooring-collection',
    slug: 'decking-flooring-collection',
    title: 'Decking Flooring Collection',
    description: 'Durable decking flooring designed for outdoor living and high-use areas, with textured surfaces that support confident everyday movement.',
    category: 'flooring',
    subCategory: 'Specialty Flooring',
    specs: {
      material: 'Decking Composite',
      finishes: ['Textured Decking'],
      installation: 'Professional Installation Available'
    },
    features: ['Weather Resistant', 'Textured Surface', 'Low Maintenance', 'Outdoor Ready'],
    applications: ['Outdoor Decks', 'Terraces', 'Poolside Areas', 'Commercial Outdoor Spaces'],
    image: LOCAL_IMAGES.decking[0],
    gallery: [
      LOCAL_IMAGES.decking[0],
      ...LOCAL_IMAGES.decking.slice(2),
    ]
  },

  // --- WALL COVERINGS & PANELS ---
  {
    id: 'imported-wallpapers',
    slug: 'imported-wallpapers',
    title: 'Imported Textured Paper Wallpapers',
    description: 'Imported textured paper wallpapers from international collections, with refined patterns and finishes for residential and commercial interiors.',
    category: 'wall-coverings',
    subCategory: 'Wallpapers',
    specs: {
      origin: 'China, Korea, Malaysia, Germany',
      finishes: ['Plain', 'Motive', 'Texture', 'Contemporary', 'Floral'],
      warranty: '2-3 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Designer Collections', 'Multiple Finishes', 'Easy Installation', 'Wide Color Palette'],
    applications: ['Bedroom Walls', 'Living Room Accent', 'Commercial Offices', 'Hospitality Spaces'],
    image: dec16Image('0126'),
    gallery: dec16Gallery('0126', '0135', '0137', '0139', '0143', '0145', '0147', '0151')
  },
  {
    id: 'custom-wall-murals',
    slug: 'custom-wall-murals',
    title: 'Customised Murals',
    description: 'A custom-printed paper wall mural for creating a distinctive decorative feature in residential and commercial interiors.',
    category: 'wall-coverings',
    subCategory: 'Customised Murals',
    specs: { 
      material: 'Custom Printed Wall Mural',
      warranty: '3-5 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Fully Customizable', 'High Resolution Printing', 'Durable Material', 'Artistic Expression'],
    applications: ['Feature Walls', 'Commercial Spaces', 'Retail Stores', 'Creative Studios', 'Children Rooms'],
    image: dec16Image('0128'),
    gallery: dec16Gallery('0128', '0130')
  },
  {
    id: 'wooden-texture-wallpaper',
    slug: 'wooden-texture-wallpaper',
    title: 'Wooden Texture Wallpaper',
    description: 'Wood-inspired wallpaper for adding the warmth and grain of timber to interior walls.',
    category: 'wall-coverings',
    subCategory: 'Wooden Texture Wallpaper',
    specs: {
      material: 'Wallpaper',
      installation: 'Professional Installation Available'
    },
    features: ['Wood-Inspired Texture', 'Decorative Wall Finish'],
    applications: ['Feature Walls', 'Living Rooms', 'Bedrooms'],
    image: dec16Image('0155'),
    gallery: [dec16Image('0155')]
  },
  {
    id: 'wall-moulding',
    slug: 'wall-moulding',
    title: 'Wall Moulding',
    description: 'Decorative wall moulding for framing panels and adding architectural detail to interior walls.',
    category: 'wall-coverings',
    subCategory: 'Wall Moulding',
    specs: {
      material: 'Decorative Moulding',
      installation: 'Professional Installation Available'
    },
    features: ['Decorative Wall Detail', 'Architectural Profile'],
    applications: ['Feature Walls', 'Living Rooms', 'Hallways'],
    image: dec16Image('0129'),
    gallery: [dec16Image('0129')]
  },
  {
    id: 'feature-wall',
    slug: 'feature-wall',
    title: 'Feature Wall',
    description: 'A decorative feature-wall treatment for creating a focal point in residential and commercial interiors.',
    category: 'wall-coverings',
    subCategory: 'Feature Wall',
    specs: {
      installation: 'Professional Installation Available'
    },
    features: ['Decorative Focal Point', 'Interior Accent Finish'],
    applications: ['Living Rooms', 'Bedrooms', 'Commercial Interiors'],
    image: dec16Image('0153'),
    gallery: [dec16Image('0153')]
  },
  {
    id: 'architectural-wall-panels',
    slug: 'architectural-wall-panels',
    title: 'Decorative Wall Panels',
    description: 'A selection of 11 distinct wall-panel styles, including fluted, smooth, and decorative finishes for residential and commercial interiors.',
    category: 'wall-coverings',
    subCategory: 'Wall Panels',
    specs: { 
      types: ['WPC Panels', 'PS Panels', '3D Panels'],
      warranty: '5 Years',
      installation: 'Professional Installation Available'
    },
    features: ['3D Design', 'Sound Insulation', 'Weather Resistant', 'Modern Aesthetic'],
    applications: ['Accent Walls', 'Office Reception', 'Commercial Interiors', 'Modern Homes', 'Restaurants'],
    image: LOCAL_IMAGES.wallPanels[0],
    gallery: LOCAL_IMAGES.wallPanels
  },
  {
    id: '3d-pu-panels',
    slug: '3d-pu-panels',
    title: '3D PU Panels',
    description: 'Three-dimensional PU wall panels for adding sculpted texture to interior feature walls.',
    category: 'wall-coverings',
    subCategory: '3D PU Panels',
    specs: {
      material: 'PU Wall Panel',
      dimensions: ['2 x 4 ft'],
      installation: 'Professional Installation Available'
    },
    features: ['Three-Dimensional Surface', 'Decorative Wall Finish'],
    applications: ['Feature Walls', 'Living Rooms', 'Commercial Interiors'],
    image: dec16Image('0101'),
    gallery: [dec16Image('0101'), dec16Image('0102')]
  },
  {
    id: '3d-wavy-pu-panels',
    slug: '3d-wavy-pu-panels',
    title: '3D Wavy PU Panels',
    description: 'Wavy-profile PU panels that create a flowing sculptural finish on interior walls.',
    category: 'wall-coverings',
    subCategory: '3D Wavy PU Panels',
    specs: {
      material: 'PU Wall Panel',
      dimensions: ['2 x 4 ft'],
      installation: 'Professional Installation Available'
    },
    features: ['Wavy Three-Dimensional Profile', 'Decorative Wall Finish'],
    applications: ['Feature Walls', 'Living Rooms', 'Commercial Interiors'],
    image: dec16Image('0104'),
    gallery: [dec16Image('0104')]
  },
  {
    id: 'mushroom-series-pu-panels',
    slug: 'mushroom-series-pu-panels',
    title: 'Mushroom Series PU Panels (4 Colours)',
    description: 'Mushroom-series PU panels shown in four color options for decorative interior walls.',
    category: 'wall-coverings',
    subCategory: 'Mushroom Series PU Panels',
    specs: {
      material: 'PU Wall Panel',
      dimensions: ['2 x 4 ft'],
      types: ['Four Color Options'],
      installation: 'Professional Installation Available'
    },
    features: ['Four Color Options', 'Three-Dimensional Pattern'],
    applications: ['Feature Walls', 'Living Rooms', 'Commercial Interiors'],
    image: '/images/dec22-updates/WhatsApp Image 2026-12-17 at 9.25.56 AM.jpeg',
    gallery: ['/images/dec22-updates/WhatsApp Image 2026-12-17 at 9.25.56 AM.jpeg']
  },
  {
    id: 'stone-design-pu-panels',
    slug: 'stone-design-pu-panels',
    title: 'Stone Design PU Panels',
    description: 'Stone-inspired PU wall panels in a range of sculpted and geometric surface designs.',
    category: 'wall-coverings',
    subCategory: 'Stone Design PU Panels',
    specs: {
      material: 'PU Wall Panel',
      dimensions: ['2 x 4 ft'],
      installation: 'Professional Installation Available'
    },
    features: ['Stone-Inspired Texture', 'Decorative Surface Options'],
    applications: ['Feature Walls', 'Living Rooms', 'Commercial Interiors'],
    image: dec16Image('0105'),
    gallery: dec16Gallery('0105', '0106', '0107', '0108', '0109', '0110')
  },
  {
    id: 'cobble-stone-series-pu-panels',
    slug: 'cobble-stone-series-pu-panels',
    title: 'Cobble Stone Series PU Panels',
    description: 'Cobble-stone-look PU wall panels in golden beige, cement grey, and charcoal grey finishes.',
    category: 'wall-coverings',
    subCategory: 'Cobble Stone Series PU Panels',
    specs: {
      material: 'PU Wall Panel',
      dimensions: ['2 x 4 ft'],
      finishes: ['Golden Beige', 'Cement Grey', 'Charcoal Grey'],
      installation: 'Professional Installation Available'
    },
    features: ['Cobble-Stone Texture', 'Three Color Options'],
    applications: ['Feature Walls', 'Living Rooms', 'Commercial Interiors'],
    image: dec16Image('0112'),
    gallery: dec16Gallery('0112', '0113', '0114')
  },
  {
    id: 'rock-series-pu-stone-2900',
    slug: 'rock-series-pu-stone-2900',
    title: 'Rock Series PU Stone (2900 x 600 mm)',
    description: 'Rock-series PU stone panel with a 2900 x 600 mm format.',
    category: 'wall-coverings',
    subCategory: 'Rock Series PU Stone',
    specs: {
      material: 'PU Stone Panel',
      dimensions: ['2900mm x 600mm'],
      installation: 'Professional Installation Available'
    },
    features: ['Rock-Look Surface', 'Large-Format Panel'],
    applications: ['Feature Walls', 'Residential Interiors', 'Commercial Interiors'],
    image: dec16Image('0118'),
    gallery: [dec16Image('0118')]
  },
  {
    id: 'rock-series-pu-stone-3000',
    slug: 'rock-series-pu-stone-3000',
    title: 'Rock Series PU Stone (3000 x 1200 mm)',
    description: 'Rock-series PU stone panel with a 3000 x 1200 mm format.',
    category: 'wall-coverings',
    subCategory: 'Rock Series PU Stone',
    specs: {
      material: 'PU Stone Panel',
      dimensions: ['3000mm x 1200mm'],
      installation: 'Professional Installation Available'
    },
    features: ['Rock-Look Surface', 'Large-Format Panel'],
    applications: ['Feature Walls', 'Residential Interiors', 'Commercial Interiors'],
    image: dec16Image('0119'),
    gallery: [dec16Image('0119')]
  },

  // --- CEILINGS ---
  {
    id: 'false-ceiling-systems',
    slug: 'false-ceiling-systems',
    title: 'False Ceiling Systems',
    description: 'Complete false ceiling solutions for aesthetic enhancement and functional benefits. Gypsum, POP, and PVC options for diverse requirements.',
    category: 'ceiling',
    subCategory: 'Ceilings',
    specs: { 
      types: ['Gypsum Ceiling', 'Dumpa Ceiling', 'POP Ceiling', 'PVC Ceiling'],
      warranty: '3-5 Years',
      installation: 'Professional Installation Required'
    },
    features: ['Lightweight', 'Easy Maintenance', 'Fire Resistant', 'Sound Dampening', 'Wire Management'],
    applications: ['Living Rooms', 'Offices', 'Retail Shops', 'Healthcare Facilities', 'Restaurants'],
    image: '/images/category-covers/2e0535eb.jpeg'
  },
  {
    id: 'ceiling-design',
    slug: 'ceiling-design',
    title: 'Ceiling Design',
    description: 'Decorative ceiling design options for residential and commercial interiors.',
    category: 'ceiling',
    subCategory: 'Ceiling Design',
    specs: {
      installation: 'Professional Installation Available'
    },
    features: ['Decorative Ceiling Finish', 'Interior Design Options'],
    applications: ['Living Rooms', 'Bedrooms', 'Commercial Interiors'],
    image: dec16Image('0127'),
    gallery: dec16Gallery('0127', '0141')
  },
  {
    id: 'pop-ceiling-design',
    slug: 'pop-ceiling-design',
    title: 'POP Ceiling Design',
    description: 'POP ceiling design reference for decorative interior ceilings.',
    category: 'ceiling',
    subCategory: 'POP Ceiling Design',
    specs: {
      material: 'POP',
      installation: 'Professional Installation Available'
    },
    features: ['Decorative Ceiling Finish'],
    applications: ['Living Rooms', 'Bedrooms', 'Commercial Interiors'],
    image: dec16Image('0131'),
    gallery: [dec16Image('0131')]
  },

  // --- WINDOW COVERINGS ---
  {
    id: 'custom-window-blinds',
    slug: 'custom-window-blinds',
    title: 'Blinds',
    description: 'Premium window blind solutions tailored to your specifications. Wooden, roller, and specialty blinds for light control and privacy.',
    category: 'window-coverings',
    subCategory: 'Blinds',
    specs: {
      types: [
        'Wooden Blinds',
        'Roller Blinds (Sunscreen, Darkout, Semi Darkout)',
        'Printed Roller Blind',
        'Zebra Blinds',
        'Shangrella Blinds',
        'Norman Blinds',
        'Mini Blind',
        'PVC Blind'
      ],
      warranty: '2-3 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Custom Sizes', 'Multiple Options', 'Light Control', 'Privacy Solutions', 'Motorized Options Available'],
    applications: ['Residential Windows', 'Office Spaces', 'Hotels', 'Restaurants', 'Showrooms'],
    image: dec16Image('0146'),
    gallery: [
      ...dec16Gallery('0146', '0148', '0150', '0152', '0154'),
      '/images/dec22-updates/WhatsApp Image 2026-12-17 at 9.13.56 AM.jpeg',
    ]
  },
  {
    id: 'window-curtains',
    slug: 'window-curtains',
    title: 'Curtains',
    description: 'Elegant custom curtains and drapes in premium fabrics. Designer collections combining functionality with interior aesthetics.',
    category: 'window-coverings',
    subCategory: 'Curtains',
    specs: { 
      material: 'Fabric & Sheer Drape',
      warranty: '2 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Custom Tailoring', 'Premium Fabrics', 'Designer Patterns', 'Motorized Options', 'Heat Insulation'],
    applications: ['Living Rooms', 'Bedrooms', 'Theater Rooms', 'Luxury Hotels', 'Corporate Offices'],
    image: dec16Image('0125'),
    gallery: [
      ...dec16Gallery('0125', '0132', '0134', '0136', '0138', '0140', '0142', '0144'),
      '/images/dec22-updates/WhatsApp Image 2026-12-17 at 9.13.37 AM.jpeg',
      '/images/dec22-updates/WhatsApp Image 2026-12-17 at 9.13.37 AM (1).jpeg',
    ]
  },
  {
    id: 'curtain-cloths',
    slug: 'curtain-cloths',
    title: 'Curtain Cloths',
    description: 'Curtain fabric selections for made-to-measure window treatments.',
    category: 'window-coverings',
    subCategory: 'Curtain Cloths',
    specs: {
      material: 'Curtain Fabric',
      installation: 'Custom Tailoring Available'
    },
    features: ['Fabric Selection', 'Made-to-Measure Options'],
    applications: ['Living Rooms', 'Bedrooms', 'Offices', 'Hospitality Spaces'],
    image: dec16Image('0120'),
    gallery: dec16Gallery('0120', '0121', '0122', '0123', '0124', '0133', '0149')
  },

  // --- DOORS ---
  {
    id: 'pvc-folding-partition-door',
    slug: 'pvc-folding-partition-door',
    title: 'Door Partition / Folding Door (PVC Material)',
    description:
      'A reference photo of an interior PVC folding door. Ask us to confirm current colors, dimensions, finishes, and specifications.',
    category: 'doors',
    subCategory: 'Door Partition / Folding Door (PVC Material)',
    specs: {
      material: 'PVC',
      types: ['Folding Door', 'Room Partition'],
      warranty: '3-5 Years',
      installation: 'Professional Installation Required',
    },
    features: ['Space-Saving', 'Lightweight', 'Easy to Maintain', 'Custom Fit'],
    applications: ['Room Dividers', 'Closets', 'Bathrooms', 'Utility Areas'],
    image: LOCAL_IMAGES.pvcFoldingDoors[0],
    gallery: [
      ...LOCAL_IMAGES.pvcFoldingDoors,
      '/images/dec22-updates/WhatsApp Image 2026-12-17 at 9.16.04 AM.jpeg',
      '/images/dec22-updates/WhatsApp Image 2026-12-17 at 9.16.04 AM (1).jpeg',
    ],
  },
  {
    id: 'wooden-door',
    slug: 'wooden-door',
    title: 'Wooden Door',
    description:
      'A supplied photo of a decorative wooden door, with detailed finishes for residential interiors and room divisions.',
    category: 'doors',
    subCategory: 'Wooden Door',
    specs: {
      material: 'Wood',
      warranty: '3-5 Years',
      installation: 'Professional Installation Required',
    },
    features: ['Decorative Finish', 'Durable Construction', 'Custom Fit'],
    applications: ['Interior Entryways', 'Living Areas', 'Bedrooms'],
    image: LOCAL_IMAGES.woodenDoor,
    gallery: [LOCAL_IMAGES.woodenDoor],
  },
  {
    id: 'aluminium-sliding-door',
    slug: 'aluminium-sliding-door',
    title: 'Aluminium Sliding Door',
    description:
      'A representative photo of a sliding glass door. Ask us to confirm current aluminium frame profiles, finishes, and specifications.',
    category: 'doors',
    subCategory: 'Aluminium Sliding Door',
    specs: {
      material: 'Aluminium and Glass',
      types: ['Sliding Door'],
      warranty: '3-5 Years',
      installation: 'Professional Installation Required',
    },
    features: ['Smooth Operation', 'Space-Saving', 'Modern Finish', 'Custom Fit'],
    applications: ['Balconies', 'Patios', 'Room Dividers'],
    image: LOCAL_IMAGES.aluminiumSlidingDoors[0],
    gallery: [
      ...LOCAL_IMAGES.aluminiumSlidingDoors,
      '/images/dec22-updates/WhatsApp Image 2026-12-17 at 9.15.40 AM.jpeg',
      '/images/dec22-updates/WhatsApp Image 2026-12-17 at 9.15.40 AM (1).jpeg',
    ],
  }
];

export const PRODUCTS: Product[] = BASE_PRODUCTS;
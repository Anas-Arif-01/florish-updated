export interface Product {
  id: string;
  slug: string;
  title: string;
  category: 'flooring' | 'wall-coverings' | 'ceiling' | 'window-coverings' | 'doors';
  subCategory: string;
  specs: {
    origin?: string;
    thickness?: string[];
    finishes?: string[];
    material?: string;
    types?: string[];
  };
  image: string;
}

export const PRODUCTS: Product[] = [
  // --- FLOORING ---
  {
    id: 'solid-wood-okan',
    slug: 'solid-wood-okan',
    title: 'Okan Solid Wood Flooring',
    category: 'flooring',
    subCategory: 'Solid Wood Floor',
    specs: { material: 'Natural Solid Wood', origin: 'Okan' },
    image: '/images/products/solid-wood.jpg'
  },
  {
    id: 'solid-wood-kasai',
    slug: 'solid-wood-kasai',
    title: 'Kasai Solid Wood Flooring',
    category: 'flooring',
    subCategory: 'Solid Wood Floor',
    specs: { material: 'Natural Solid Wood', origin: 'Kasai Wood' },
    image: '/images/products/solid-wood.jpg'
  },
  {
    id: 'solid-wood-oak',
    slug: 'solid-wood-oak',
    title: 'Oak Solid Wood Flooring',
    category: 'flooring',
    subCategory: 'Solid Wood Floor',
    specs: { material: 'Natural Solid Wood', origin: 'Oak Wood' },
    image: '/images/products/solid-wood.jpg'
  },
  {
    id: 'chinese-laminate-flooring',
    slug: 'chinese-laminate-flooring',
    title: 'Chinese Laminate Flooring',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: {
      origin: 'China',
      thickness: ['8mm', '10mm', '12mm'],
      finishes: ['Matt', 'Semi Gloss', 'High Gloss', '3-Strip', 'EIR Surface', 'Square Edge', 'Herringbone']
    },
    image: '/images/products/laminate.jpg'
  },
  {
    id: 'german-laminate-flooring',
    slug: 'german-laminate-flooring',
    title: 'German Laminate Flooring',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: { origin: 'Germany', material: 'HDF Laminate' },
    image: '/images/products/laminate.jpg'
  },
  {
    id: 'turkish-laminate-flooring',
    slug: 'turkish-laminate-flooring',
    title: 'Turkish Laminate Flooring',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: { origin: 'Turkey', material: 'HDF Laminate' },
    image: '/images/products/laminate.jpg'
  },
  {
    id: 'krono-swiss-laminate-flooring',
    slug: 'krono-swiss-laminate-flooring',
    title: 'Krono Swiss Laminate Flooring',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: { origin: 'Switzerland', material: 'HDF High Density Laminate' },
    image: '/images/products/laminate.jpg'
  },
  {
    id: 'spc-flooring-collection',
    slug: 'spc-flooring-collection',
    title: 'SPC Stone Polymer Flooring',
    category: 'flooring',
    subCategory: 'SPC Flooring',
    specs: { material: 'Stone Plastic Composite', types: ['Standard Plank', 'Herringbone SPC'] },
    image: '/images/products/spc.jpg'
  },
  {
    id: 'vinyl-flooring-collection',
    slug: 'vinyl-flooring-collection',
    title: 'Vinyl & Carpet Tile Flooring',
    category: 'flooring',
    subCategory: 'Vinyl Flooring',
    specs: { types: ['Roll Vinyl Flooring', 'Carpet Tile Flooring'] },
    image: '/images/products/vinyl.jpg'
  },
  {
    id: 'gym-decking-flooring',
    slug: 'gym-decking-flooring',
    title: 'Gym & Outdoor Decking Flooring',
    category: 'flooring',
    subCategory: 'Specialty Flooring',
    specs: { types: ['Gym Flooring', 'Decking Flooring'] },
    image: '/images/products/decking.jpg'
  },

  // --- WALL COVERINGS & PANELS ---
  {
    id: 'imported-wallpapers',
    slug: 'imported-wallpapers',
    title: 'Designer Imported Wallpapers',
    category: 'wall-coverings',
    subCategory: 'Wallpaper',
    specs: {
      origin: 'Chinese, Korean, Malaysian, German',
      finishes: ['Plain', 'Motive', 'Texture', 'Contemporary', 'Floral']
    },
    image: '/images/products/wallpaper.jpg'
  },
  {
    id: 'custom-wall-murals',
    slug: 'custom-wall-murals',
    title: 'Customized Wall Murals',
    category: 'wall-coverings',
    subCategory: 'Murals',
    specs: { material: 'Custom Printed Wall Mural' },
    image: '/images/products/mural.jpg'
  },
  {
    id: 'architectural-wall-panels',
    slug: 'architectural-wall-panels',
    title: 'Decorative Wall Panels',
    category: 'wall-coverings',
    subCategory: 'Wall Panels',
    specs: { types: ['WPC Panels', 'PS Panels', '3D Panels'] },
    image: '/images/products/panels.jpg'
  },

  // --- CEILINGS ---
  {
    id: 'false-ceiling-systems',
    slug: 'false-ceiling-systems',
    title: 'False Ceiling Systems',
    category: 'ceiling',
    subCategory: 'Ceilings',
    specs: { types: ['Gypsum Ceiling', 'Dampr Ceiling', 'POP Ceiling', 'PVC Ceiling'] },
    image: '/images/products/ceiling.jpg'
  },

  // --- WINDOW COVERINGS ---
  {
    id: 'custom-window-blinds',
    slug: 'custom-window-blinds',
    title: 'Customized Window Blinds',
    category: 'window-coverings',
    subCategory: 'Window Blinds',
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
      ]
    },
    image: '/images/products/blinds.jpg'
  },
  {
    id: 'window-curtains',
    slug: 'window-curtains',
    title: 'Custom Window Curtains',
    category: 'window-coverings',
    subCategory: 'Curtains',
    specs: { material: 'Fabric & Sheer Drape' },
    image: '/images/products/curtains.jpg'
  },

  // --- DOORS ---
  {
    id: 'folding-sliding-doors',
    slug: 'folding-sliding-doors',
    title: 'Folding & Sliding Doors',
    category: 'doors',
    subCategory: 'Doors',
    specs: { types: ['PVC Folding Door', 'Solid Wooden Door', 'Aluminium Sliding Door'] },
    image: '/images/products/doors.jpg'
  }
];
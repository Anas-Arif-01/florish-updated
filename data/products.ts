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
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'solid-wood-kasai',
    slug: 'solid-wood-kasai',
    title: 'Kasai Solid Wood Flooring',
    category: 'flooring',
    subCategory: 'Solid Wood Floor',
    specs: { material: 'Natural Solid Wood', origin: 'Kasai Wood' },
    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'solid-wood-oak',
    slug: 'solid-wood-oak',
    title: 'Oak Solid Wood Flooring',
    category: 'flooring',
    subCategory: 'Solid Wood Floor',
    specs: { material: 'Natural Solid Wood', origin: 'Oak Wood' },
    image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=1200&auto=format&fit=crop'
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
    image: 'https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'german-laminate-flooring',
    slug: 'german-laminate-flooring',
    title: 'German Laminate Flooring',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: { origin: 'Germany', material: 'HDF Laminate' },
    image: 'https://images.unsplash.com/photo-1534349735944-2b3a6f7a268f?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'turkish-laminate-flooring',
    slug: 'turkish-laminate-flooring',
    title: 'Turkish Laminate Flooring',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: { origin: 'Turkey', material: 'HDF Laminate' },
    image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'krono-swiss-laminate-flooring',
    slug: 'krono-swiss-laminate-flooring',
    title: 'Krono Swiss Laminate Flooring',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    specs: { origin: 'Switzerland', material: 'HDF High Density Laminate' },
    image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'spc-flooring-collection',
    slug: 'spc-flooring-collection',
    title: 'SPC Stone Polymer Flooring',
    category: 'flooring',
    subCategory: 'SPC Flooring',
    specs: { material: 'Stone Plastic Composite', types: ['Standard Plank', 'Herringbone SPC'] },
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'vinyl-flooring-collection',
    slug: 'vinyl-flooring-collection',
    title: 'Vinyl & Carpet Tile Flooring',
    category: 'flooring',
    subCategory: 'Vinyl Flooring',
    specs: { types: ['Roll Vinyl Flooring', 'Carpet Tile Flooring'] },
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'gym-decking-flooring',
    slug: 'gym-decking-flooring',
    title: 'Gym & Outdoor Decking Flooring',
    category: 'flooring',
    subCategory: 'Specialty Flooring',
    specs: { types: ['Gym Flooring', 'Decking Flooring'] },
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=1200&auto=format&fit=crop'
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
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'custom-wall-murals',
    slug: 'custom-wall-murals',
    title: 'Customized Wall Murals',
    category: 'wall-coverings',
    subCategory: 'Murals',
    specs: { material: 'Custom Printed Wall Mural' },
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'architectural-wall-panels',
    slug: 'architectural-wall-panels',
    title: 'Decorative Wall Panels',
    category: 'wall-coverings',
    subCategory: 'Wall Panels',
    specs: { types: ['WPC Panels', 'PS Panels', '3D Panels'] },
    image: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?q=80&w=1200&auto=format&fit=crop'
  },

  // --- CEILINGS ---
  {
    id: 'false-ceiling-systems',
    slug: 'false-ceiling-systems',
    title: 'False Ceiling Systems',
    category: 'ceiling',
    subCategory: 'Ceilings',
    specs: { types: ['Gypsum Ceiling', 'Dampr Ceiling', 'POP Ceiling', 'PVC Ceiling'] },
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop'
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
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'window-curtains',
    slug: 'window-curtains',
    title: 'Custom Window Curtains',
    category: 'window-coverings',
    subCategory: 'Curtains',
    specs: { material: 'Fabric & Sheer Drape' },
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop'
  },

  // --- DOORS ---
  {
    id: 'folding-sliding-doors',
    slug: 'folding-sliding-doors',
    title: 'Folding & Sliding Doors',
    category: 'doors',
    subCategory: 'Doors',
    specs: { types: ['PVC Folding Door', 'Solid Wooden Door', 'Aluminium Sliding Door'] },
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop'
  }
];
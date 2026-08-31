export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: 'flooring' | 'wall-coverings' | 'ceiling' | 'window-coverings' | 'doors';
  subCategory: string;
  priceRange: string;
  specs: {
    origin?: string;
    thickness?: string[];
    finishes?: string[];
    material?: string;
    types?: string[];
    warranty?: string;
    installation?: string;
  };
  features: string[];
  applications: string[];
  image: string;
  gallery?: string[];
}

export const PRODUCTS: Product[] = [
  // --- FLOORING ---
  {
    id: 'solid-wood-okan',
    slug: 'solid-wood-okan',
    title: 'Okan Solid Wood Flooring',
    description: 'Premium Okan solid wood flooring offering exceptional durability and natural warmth. Perfect for residential and commercial spaces seeking luxury timber floors.',
    category: 'flooring',
    subCategory: 'Solid Wood Floor',
    priceRange: '₨ 250 - 350 per sq.ft',
    specs: { 
      material: 'Natural Solid Wood', 
      origin: 'Okan',
      warranty: '5 Years',
      installation: 'Professional Installation Available'
    },
    features: ['100% Natural Wood', 'High Durability', 'Elegant Finish', 'Water Resistant Coating'],
    applications: ['Living Rooms', 'Bedrooms', 'Offices', 'Commercial Spaces'],
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'solid-wood-kasai',
    slug: 'solid-wood-kasai',
    title: 'Kasai Solid Wood Flooring',
    description: 'Authentic Kasai wood flooring bringing African elegance to your interiors. Known for its rich color and exceptional strength, ideal for premium residential projects.',
    category: 'flooring',
    subCategory: 'Solid Wood Floor',
    priceRange: '₨ 280 - 380 per sq.ft',
    specs: { 
      material: 'Natural Solid Wood', 
      origin: 'Kasai Wood',
      warranty: '5 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Premium Quality', 'Rich Natural Color', 'Excellent Grain Pattern', 'Scratch Resistant'],
    applications: ['Luxury Homes', 'Villas', 'High-End Offices', 'Hotels'],
    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'solid-wood-oak',
    slug: 'solid-wood-oak',
    title: 'Oak Solid Wood Flooring',
    description: 'Classic and timeless oak wood flooring combining beauty with exceptional durability. Available in various finishes for contemporary and traditional interiors.',
    category: 'flooring',
    subCategory: 'Solid Wood Floor',
    priceRange: '₨ 240 - 340 per sq.ft',
    specs: { 
      material: 'Natural Solid Wood', 
      origin: 'Oak Wood',
      warranty: '5 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Time-Tested Quality', 'Natural Beauty', 'High Hardness', 'Versatile Design'],
    applications: ['Residential Spaces', 'Traditional Homes', 'Libraries', 'Study Rooms'],
    image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'chinese-laminate-flooring',
    slug: 'chinese-laminate-flooring',
    title: 'Chinese Laminate Flooring',
    description: 'High-quality laminate flooring from China offering budget-friendly elegance. Multiple finishes and thickness options for every interior design need.',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    priceRange: '₨ 80 - 150 per sq.ft',
    specs: {
      origin: 'China',
      thickness: ['8mm', '10mm', '12mm'],
      finishes: ['Matt', 'Semi Gloss', 'High Gloss', '3-Strip', 'EIR Surface', 'Square Edge', 'Herringbone'],
      warranty: '3-5 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Affordable Pricing', 'Scratch Resistant', 'Water Resistant', 'Easy Maintenance', 'Wide Color Range'],
    applications: ['Apartments', 'Budget Projects', 'Commercial Spaces', 'High Traffic Areas'],
    image: 'https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'german-laminate-flooring',
    slug: 'german-laminate-flooring',
    title: 'German Laminate Flooring',
    description: 'Premium German-made laminate flooring with superior quality and longevity. Known for exceptional durability and authentic wood appearance.',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    priceRange: '₨ 150 - 250 per sq.ft',
    specs: { 
      origin: 'Germany', 
      material: 'HDF Laminate',
      warranty: '10 Years',
      installation: 'Professional Installation Available'
    },
    features: ['German Engineering', 'High Durability', 'Authentic Look', 'Eco-Friendly'],
    applications: ['Premium Homes', 'Office Buildings', 'Retail Spaces', 'Restaurants'],
    image: 'https://images.unsplash.com/photo-1534349735944-2b3a6f7a268f?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'turkish-laminate-flooring',
    slug: 'turkish-laminate-flooring',
    title: 'Turkish Laminate Flooring',
    description: 'Mid-range Turkish laminate flooring delivering excellent value and style. Perfect balance between cost and quality for modern interiors.',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    priceRange: '₨ 120 - 200 per sq.ft',
    specs: { 
      origin: 'Turkey', 
      material: 'HDF Laminate',
      warranty: '7 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Quality Construction', 'Wide Design Range', 'Durable Surface', 'Cost-Effective'],
    applications: ['Modern Homes', 'Offices', 'Retail Stores', 'Healthcare Facilities'],
    image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'krono-swiss-laminate-flooring',
    slug: 'krono-swiss-laminate-flooring',
    title: 'Krono Swiss Laminate Flooring',
    description: 'Luxury Swiss laminate flooring from renowned manufacturer. Premium quality, innovative designs, and exceptional durability for discerning customers.',
    category: 'flooring',
    subCategory: 'Laminate Floor',
    priceRange: '₨ 200 - 350 per sq.ft',
    specs: { 
      origin: 'Switzerland', 
      material: 'HDF High Density Laminate',
      warranty: '15 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Swiss Quality', 'Innovative Design', 'Superior Durability', 'Luxury Appeal'],
    applications: ['Premium Villas', 'Executive Offices', 'Luxury Hotels', 'High-End Retail'],
    image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'spc-flooring-collection',
    slug: 'spc-flooring-collection',
    title: 'SPC Stone Polymer Flooring',
    description: 'Modern SPC flooring combining stone and polymer for ultimate waterproofing. Ideal for kitchens, bathrooms, and areas prone to moisture.',
    category: 'flooring',
    subCategory: 'SPC Flooring',
    priceRange: '₨ 140 - 220 per sq.ft',
    specs: { 
      material: 'Stone Plastic Composite', 
      types: ['Standard Plank', 'Herringbone SPC'],
      warranty: '10 Years',
      installation: 'Professional Installation Available'
    },
    features: ['100% Waterproof', 'Rigid Structure', 'Easy Installation', 'UV Resistant'],
    applications: ['Kitchens', 'Bathrooms', 'Swimming Pools', 'Wet Areas', 'Commercial Kitchens'],
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'vinyl-flooring-collection',
    slug: 'vinyl-flooring-collection',
    title: 'Vinyl & Carpet Tile Flooring',
    description: 'Versatile vinyl and carpet tile solutions for diverse interior needs. Combines comfort, style, and practical maintenance for residential and commercial spaces.',
    category: 'flooring',
    subCategory: 'Vinyl Flooring',
    priceRange: '₨ 60 - 150 per sq.ft',
    specs: { 
      types: ['Roll Vinyl Flooring', 'Carpet Tile Flooring'],
      warranty: '3-5 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Soft Underfoot', 'Sound Dampening', 'Comfortable', 'Budget-Friendly'],
    applications: ['Bedrooms', 'Living Rooms', 'Offices', 'Schools', 'Healthcare Facilities'],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'gym-decking-flooring',
    slug: 'gym-decking-flooring',
    title: 'Gym & Outdoor Decking Flooring',
    description: 'Specialized flooring for high-performance environments. Engineered for impact absorption and weather resistance in gyms and outdoor spaces.',
    category: 'flooring',
    subCategory: 'Specialty Flooring',
    priceRange: '₨ 180 - 300 per sq.ft',
    specs: { 
      types: ['Gym Flooring', 'Decking Flooring'],
      warranty: '5-7 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Impact Resistant', 'Weather Resistant', 'Safety Features', 'Professional Grade'],
    applications: ['Fitness Centers', 'Sports Facilities', 'Outdoor Decks', 'Playgrounds', 'Commercial Kitchens'],
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=1200&auto=format&fit=crop'
  },

  // --- WALL COVERINGS & PANELS ---
  {
    id: 'imported-wallpapers',
    slug: 'imported-wallpapers',
    title: 'Designer Imported Wallpapers',
    description: 'Curated collection of designer wallpapers from international brands. Transform your walls with contemporary, traditional, or artistic designs.',
    category: 'wall-coverings',
    subCategory: 'Wallpaper',
    priceRange: '₨ 50 - 300 per roll',
    specs: {
      origin: 'China, Korea, Malaysia, Germany',
      finishes: ['Plain', 'Motive', 'Texture', 'Contemporary', 'Floral'],
      warranty: '2-3 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Designer Collections', 'Multiple Finishes', 'Easy Installation', 'Wide Color Palette'],
    applications: ['Bedroom Walls', 'Living Room Accent', 'Commercial Offices', 'Hospitality Spaces'],
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'custom-wall-murals',
    slug: 'custom-wall-murals',
    title: 'Customized Wall Murals',
    description: 'Personalized wall murals bringing your vision to life. Custom-printed designs for unique, artistic interiors in homes and commercial spaces.',
    category: 'wall-coverings',
    subCategory: 'Murals',
    priceRange: '₨ 100 - 500 per sq.ft',
    specs: { 
      material: 'Custom Printed Wall Mural',
      warranty: '3-5 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Fully Customizable', 'High Resolution Printing', 'Durable Material', 'Artistic Expression'],
    applications: ['Feature Walls', 'Commercial Spaces', 'Retail Stores', 'Creative Studios', 'Children Rooms'],
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'architectural-wall-panels',
    slug: 'architectural-wall-panels',
    title: 'Decorative Wall Panels',
    description: 'Modern 3D wall panels adding depth and texture to interior spaces. WPC and PS panels for contemporary design with architectural appeal.',
    category: 'wall-coverings',
    subCategory: 'Wall Panels',
    priceRange: '₨ 120 - 250 per sq.ft',
    specs: { 
      types: ['WPC Panels', 'PS Panels', '3D Panels'],
      warranty: '5 Years',
      installation: 'Professional Installation Available'
    },
    features: ['3D Design', 'Sound Insulation', 'Weather Resistant', 'Modern Aesthetic'],
    applications: ['Accent Walls', 'Office Reception', 'Commercial Interiors', 'Modern Homes', 'Restaurants'],
    image: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?q=80&w=1200&auto=format&fit=crop'
  },

  // --- CEILINGS ---
  {
    id: 'false-ceiling-systems',
    slug: 'false-ceiling-systems',
    title: 'False Ceiling Systems',
    description: 'Complete false ceiling solutions for aesthetic enhancement and functional benefits. Gypsum, POP, and PVC options for diverse requirements.',
    category: 'ceiling',
    subCategory: 'Ceilings',
    priceRange: '₨ 80 - 200 per sq.ft',
    specs: { 
      types: ['Gypsum Ceiling', 'Dampr Ceiling', 'POP Ceiling', 'PVC Ceiling'],
      warranty: '3-5 Years',
      installation: 'Professional Installation Required'
    },
    features: ['Lightweight', 'Easy Maintenance', 'Fire Resistant', 'Sound Dampening', 'Wire Management'],
    applications: ['Living Rooms', 'Offices', 'Retail Shops', 'Healthcare Facilities', 'Restaurants'],
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop'
  },

  // --- WINDOW COVERINGS ---
  {
    id: 'custom-window-blinds',
    slug: 'custom-window-blinds',
    title: 'Customized Window Blinds',
    description: 'Premium window blind solutions tailored to your specifications. Wooden, roller, and specialty blinds for light control and privacy.',
    category: 'window-coverings',
    subCategory: 'Window Blinds',
    priceRange: '₨ 200 - 1000 per window',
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
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'window-curtains',
    slug: 'window-curtains',
    title: 'Custom Window Curtains',
    description: 'Elegant custom curtains and drapes in premium fabrics. Designer collections combining functionality with interior aesthetics.',
    category: 'window-coverings',
    subCategory: 'Curtains',
    priceRange: '₨ 300 - 1500 per window',
    specs: { 
      material: 'Fabric & Sheer Drape',
      warranty: '2 Years',
      installation: 'Professional Installation Available'
    },
    features: ['Custom Tailoring', 'Premium Fabrics', 'Designer Patterns', 'Motorized Options', 'Heat Insulation'],
    applications: ['Living Rooms', 'Bedrooms', 'Theater Rooms', 'Luxury Hotels', 'Corporate Offices'],
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop'
  },

  // --- DOORS ---
  {
    id: 'folding-sliding-doors',
    slug: 'folding-sliding-doors',
    title: 'Folding & Sliding Doors',
    description: 'Space-saving door solutions for modern interiors. Premium folding and sliding doors in wood and aluminum for seamless transitions.',
    category: 'doors',
    subCategory: 'Doors',
    priceRange: '₨ 500 - 3000 per door',
    specs: { 
      types: ['PVC Folding Door', 'Solid Wooden Door', 'Aluminium Sliding Door'],
      warranty: '3-5 Years',
      installation: 'Professional Installation Required'
    },
    features: ['Space-Saving', 'Smooth Operation', 'Weather Resistant', 'Security Features', 'Multiple Finishes'],
    applications: ['Closets', 'Room Dividers', 'Wardrobes', 'Shower Enclosures', 'Balcony Access'],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop'
  }
];
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import MaterialHero from '@/components/MaterialHero';
import { 
  Layers, 
  Sparkles, 
  Grid, 
  Eye, 
  DoorClosed, 
  ArrowUpRight, 
  Calculator, 
  ShieldCheck, 
  Ruler, 
  Truck,
  CheckCircle2,
  Filter
} from 'lucide-react';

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
      finishes: ['Matt', 'Semi Gloss', 'High Gloss', 'Herringbone']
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
      origin: 'Chinese, Korean, German',
      finishes: ['Plain', 'Motive', 'Texture', 'Contemporary']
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
      types: ['Wooden Blinds', 'Roller Blinds', 'Zebra Blinds', 'PVC Blind']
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

const CATEGORIES = [
  {
    title: 'Flooring',
    slug: 'flooring',
    desc: 'Solid Wood, 12mm German HDF, SPC Rigid Core, Vinyl, Gym & Decking',
    icon: Layers,
    count: '8+ Types'
  },
  {
    title: 'Wall Coverings',
    slug: 'wall-coverings',
    desc: 'Imported Wallpapers, Acoustic Fluted Slats, WPC & 3D Architectural Panels',
    icon: Sparkles,
    count: '3 Categories'
  },
  {
    title: 'Ceilings',
    slug: 'ceiling',
    desc: 'Gypsum Board, Dampr Acoustic Tiles, POP & Metal False Ceilings',
    icon: Grid,
    count: '4 Finishes'
  },
  {
    title: 'Window Coverings',
    slug: 'window-coverings',
    desc: 'Motorized Roller, Double Zebra, Architectural Wooden Blinds & Fabrics',
    icon: Eye,
    count: '9+ Styles'
  },
  {
    title: 'Doors',
    slug: 'doors',
    desc: 'PVC Folding Accordion, Solid Okan Hardwood & Slim Aluminium Profiles',
    icon: DoorClosed,
    count: '3 Materials'
  },
];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredProducts = activeCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-stone-800 font-sans antialiased selection:bg-amber-100 selection:text-amber-900">
      
      {/* --- HERO SECTION --- */}
      <MaterialHero />

      {/* --- TECHNICAL VALUE PROPOSITIONS --- */}
      <section className="bg-stone-100/70 border-y border-stone-200/80 py-10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="flex items-start space-x-4 p-4 rounded-xl bg-white/60 border border-stone-200/50 shadow-sm transition-transform hover:-translate-y-0.5">
            <div className="p-2.5 rounded-lg bg-amber-50 text-amber-800 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-stone-900 uppercase tracking-wider">Imported Quality Standards</p>
              <p className="text-xs text-stone-500 mt-1 leading-relaxed">German AC5 grade surfaces, certified Korean &amp; Turkish manufacturing precision.</p>
            </div>
          </div>

          <div className="flex items-start space-x-4 p-4 rounded-xl bg-white/60 border border-stone-200/50 shadow-sm transition-transform hover:-translate-y-0.5">
            <div className="p-2.5 rounded-lg bg-stone-200/60 text-stone-700 shrink-0">
              <Ruler className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-stone-900 uppercase tracking-wider">Precision Site Measurements</p>
              <p className="text-xs text-stone-500 mt-1 leading-relaxed">Millimeter-accurate tolerances, sub-floor preparation analysis, and precise layout planning.</p>
            </div>
          </div>

          <div className="flex items-start space-x-4 p-4 rounded-xl bg-white/60 border border-stone-200/50 shadow-sm transition-transform hover:-translate-y-0.5">
            <div className="p-2.5 rounded-lg bg-amber-50 text-amber-800 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-stone-900 uppercase tracking-wider">Turnkey Supply &amp; Execution</p>
              <p className="text-xs text-stone-500 mt-1 leading-relaxed">End-to-end architectural finishing, white-glove material delivery, and master installation.</p>
            </div>
          </div>

        </div>
      </section>

      {/* --- CATEGORIES MATRIX GRID --- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b border-stone-200 pb-6 gap-4">
          <div>
            <span className="text-xs font-medium uppercase text-amber-800 tracking-widest block mb-1">
              Structural Sections
            </span>
            <h2 className="text-3xl font-serif font-light text-stone-900 tracking-tight">
              Explore Material Categories
            </h2>
          </div>
          <Link 
            href="/catalog" 
            className="inline-flex items-center text-xs font-medium text-stone-600 hover:text-amber-800 gap-1.5 transition-colors group"
          >
            Catalog Index 
            <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <Link
                key={cat.slug}
                href={`/catalog?category=${cat.slug}`}
                className="group relative bg-white rounded-2xl border border-stone-200/80 p-8 hover:border-amber-700/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-center group-hover:bg-amber-50 group-hover:border-amber-200 transition-colors">
                      <IconComponent className="w-5 h-5 text-stone-700 group-hover:text-amber-800 transition-colors" />
                    </div>
                    <span className="text-[11px] font-medium uppercase tracking-wider text-stone-600 bg-stone-100 px-3 py-1 rounded-full border border-stone-200">
                      {cat.count}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif text-stone-900 group-hover:text-amber-800 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-stone-500 text-xs mt-2.5 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-stone-100 flex items-center justify-between text-xs font-medium text-stone-500 group-hover:text-amber-800 transition-colors">
                  <span>Explore Specifications</span>
                  <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-stone-400 group-hover:text-amber-800" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* --- ADDED SECTION: DYNAMIC PRODUCT GALLERY --- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-white rounded-3xl border border-stone-200/80 shadow-sm mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-stone-100 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-amber-800 text-xs font-medium uppercase tracking-widest mb-2">
              <Filter className="w-3.5 h-3.5" /> Curated Collection
            </div>
            <h2 className="text-3xl font-serif font-light text-stone-900">Featured Interior Finishes</h2>
            <p className="text-stone-500 text-xs sm:text-sm mt-1">Browse our architectural materials and high-performance surface solutions.</p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'All Products', value: 'all' },
              { label: 'Flooring', value: 'flooring' },
              { label: 'Wall Coverings', value: 'wall-coverings' },
              { label: 'Ceilings', value: 'ceiling' },
              { label: 'Window Coverings', value: 'window-coverings' },
              { label: 'Doors', value: 'doors' }
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveCategory(tab.value)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  activeCategory === tab.value
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200/70'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div 
              key={product.id} 
              className="group bg-stone-50/60 rounded-2xl border border-stone-200/60 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="relative h-52 w-full overflow-hidden bg-stone-200">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-white/90 backdrop-blur-md text-stone-800 text-[10px] uppercase font-semibold px-2.5 py-1 rounded-md border border-stone-200/60 shadow-sm">
                    {product.subCategory}
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-base font-serif text-stone-900 group-hover:text-amber-800 transition-colors">
                    {product.title}
                  </h4>

                  {/* Specifications Badge List */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {product.specs.origin && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-stone-600 bg-white px-2 py-0.5 rounded border border-stone-200">
                        <CheckCircle2 className="w-3 h-3 text-amber-700" /> {product.specs.origin}
                      </span>
                    )}
                    {product.specs.material && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-stone-600 bg-white px-2 py-0.5 rounded border border-stone-200">
                        {product.specs.material}
                      </span>
                    )}
                    {product.specs.thickness && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-stone-600 bg-white px-2 py-0.5 rounded border border-stone-200">
                        {product.specs.thickness.join(', ')}
                      </span>
                    )}
                  </div>
                </div>

                <Link
                  href={`/products/${product.slug}`}
                  className="mt-5 text-xs font-medium text-stone-700 hover:text-amber-800 flex items-center justify-between pt-3 border-t border-stone-200/60"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- AREA CALCULATOR CTA BANNER --- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-stone-900 text-stone-100 rounded-3xl p-8 sm:p-14 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-xl text-center lg:text-left relative z-10">
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-medium uppercase tracking-widest mb-3">
              <Calculator className="w-4 h-4 text-amber-400" /> Material Estimation Utility
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif text-white">Planning Material Coverage?</h2>
            <p className="text-stone-300 text-xs sm:text-sm mt-3 leading-relaxed">
              Calculate net surface coverage square footage ($L \times W$) and automatically apply cutting wastage margins (5%–20%) for accurate project budgeting.
            </p>
          </div>

          <Link
            href="/quote"
            className="relative z-10 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-stone-950 font-medium text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shrink-0 hover:shadow-amber-500/20"
          >
            Launch Coverage Calculator
          </Link>
        </div>
      </section>
      
    </div>
  );
}
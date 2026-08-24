import Link from 'next/link';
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
  Truck 
} from 'lucide-react';

const CATEGORIES = [
  {
    title: 'Flooring',
    slug: 'flooring',
    desc: 'Solid Wood, 12mm German HDF, SPC Rigid Core, Vinyl, Gym & Decking',
    icon: Layers,
    accent: 'border-amber-500/30 text-amber-400',
    count: '8+ Types'
  },
  {
    title: 'Wall Coverings',
    slug: 'wall-coverings',
    desc: 'Imported Wallpapers, Acoustic Fluted Slats, WPC & 3D Architectural Panels',
    icon: Sparkles,
    accent: 'border-teal-500/30 text-teal-400',
    count: '3 Categories'
  },
  {
    title: 'Ceilings',
    slug: 'ceiling',
    desc: 'Gypsum Board, Dampr Acoustic Tiles, POP & Metal False Ceilings',
    icon: Grid,
    accent: 'border-slate-500/30 text-slate-300',
    count: '4 Finishes'
  },
  {
    title: 'Window Coverings',
    slug: 'window-coverings',
    desc: 'Motorized Roller, Double Zebra, Architectural Wooden Blinds & Fabrics',
    icon: Eye,
    accent: 'border-amber-500/30 text-amber-400',
    count: '9+ Styles'
  },
  {
    title: 'Doors',
    slug: 'doors',
    desc: 'PVC Folding Accordion, Solid Okan Hardwood & Slim Aluminium Profiles',
    icon: DoorClosed,
    accent: 'border-teal-500/30 text-teal-400',
    count: '3 Materials'
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0B0F12] text-slate-100">
      {/* --- HERO SECTION --- */}
      <MaterialHero />

      {/* --- TECHNICAL VALUE PROPOSITIONS --- */}
      <section className="bg-[#161C22] border-y border-slate-800/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="flex items-center justify-center gap-3 p-2 font-mono">
            <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="text-left">
              <p className="text-xs font-bold text-slate-200 uppercase tracking-wider">Imported Quality</p>
              <p className="text-[11px] text-slate-500">German AC5, Korean &amp; Turkish Standards</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 p-2 font-mono">
            <Ruler className="w-5 h-5 text-teal-400 shrink-0" />
            <div className="text-left">
              <p className="text-xs font-bold text-slate-200 uppercase tracking-wider">Site Measurements</p>
              <p className="text-[11px] text-slate-500">Millimeter-accurate tolerances &amp; layout planning</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 p-2 font-mono">
            <Truck className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="text-left">
              <p className="text-xs font-bold text-slate-200 uppercase tracking-wider">Supply &amp; Installation</p>
              <p className="text-[11px] text-slate-500">Complete architectural finishing execution</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CATEGORIES MATRIX GRID --- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-end mb-10 border-b border-slate-800 pb-4">
          <div>
            <span className="text-[10px] font-mono uppercase text-teal-400 tracking-widest block">
              Structural Sections
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif text-slate-50 mt-1">
              Explore Material Categories
            </h2>
          </div>
          <Link 
            href="/catalog" 
            className="hidden sm:flex items-center text-xs font-mono text-amber-400 hover:text-amber-300 gap-1 transition-colors"
          >
            Catalog Index <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <Link
                key={cat.slug}
                href={`/catalog?category=${cat.slug}`}
                className="group relative bg-[#161C22] rounded-2xl border border-slate-800 p-6 hover:border-amber-400/40 transition-all duration-300 flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-xl bg-[#0B0F12] border border-slate-800 flex items-center justify-center group-hover:border-amber-400/50 transition-colors">
                      <IconComponent className="w-5 h-5 text-slate-300 group-hover:text-amber-400 transition-colors" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-teal-400 bg-teal-950/80 px-2.5 py-1 rounded border border-teal-800/60">
                      {cat.count}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif text-slate-100 group-hover:text-amber-400 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-slate-400 text-xs mt-2 leading-relaxed font-mono">
                    {cat.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400 group-hover:text-amber-400 transition-colors">
                  <span>Explore Specifications</span>
                  <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-slate-500 group-hover:text-amber-400" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* --- AREA CALCULATOR CTA BANNER --- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-[#161C22] border border-slate-800 rounded-2xl p-8 sm:p-12 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-xl text-center lg:text-left relative z-10">
            <div className="inline-flex items-center gap-2 text-teal-400 text-xs font-mono uppercase tracking-widest mb-3">
              <Calculator className="w-4 h-4 text-amber-400" /> Material Estimation Utility
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif text-slate-50">Planning Material Coverage?</h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed font-mono">
              Calculate net area square footage ($L \times W$) and apply precise cutting wastage margins (5%–20%) prior to site measurements.
            </p>
          </div>

          <Link
            href="/quote"
            className="relative z-10 px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-mono text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md shrink-0"
          >
            Launch Coverage Calculator
          </Link>
        </div>
      </section>
    </div>
  );
}
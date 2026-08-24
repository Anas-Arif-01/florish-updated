import Link from 'next/link';
import { Layers, Calculator, PhoneCall } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-base">
            F
          </div>
          <span className="font-extrabold text-slate-900 text-lg tracking-tight">
            Flourish <span className="text-emerald-600 font-normal">Interiors</span>
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/catalog" className="text-xs sm:text-sm font-semibold text-slate-700 hover:text-emerald-600 transition-colors flex items-center gap-1">
            <Layers className="w-4 h-4" /> Catalog
          </Link>
          <Link href="/quote" className="text-xs sm:text-sm font-semibold text-slate-700 hover:text-emerald-600 transition-colors flex items-center gap-1">
            <Calculator className="w-4 h-4" /> Calculator
          </Link>
          <a
            href="https://wa.me/923000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-xs font-semibold transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5" /> Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
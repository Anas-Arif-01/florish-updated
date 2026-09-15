import Image from 'next/image';
import Link from 'next/link';
import { Layers, PhoneCall, Info } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="relative h-10 w-10 shrink-0">
            <Image
              src="/header logo BG.png"
              alt="Flourish Interiors logo"
              fill
              priority
              className="object-contain"
            />
          </div>
          <span className="font-extrabold text-stone-900 text-lg tracking-tight">
            Flourish <span className="text-amber-600 font-normal">Interiors</span>
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/catalog" className="text-xs sm:text-sm font-semibold text-stone-700 hover:text-amber-600 transition-colors flex items-center gap-1">
            <Layers className="w-4 h-4" /> Catalog
          </Link>
          <Link href="/about" className="text-xs sm:text-sm font-semibold text-stone-700 hover:text-amber-600 transition-colors flex items-center gap-1">
            <Info className="w-4 h-4" /> About
          </Link>
          <a
            href="https://wa.me/923299906666"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 text-amber-700 hover:bg-amber-100 rounded-lg text-xs font-semibold transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5" /> Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
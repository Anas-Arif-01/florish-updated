import Image from 'next/image';
import Link from 'next/link';
import { Layers, PhoneCall, Info } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#EBD9F1] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo + wordmark */}
        <Link href="/" className="flex items-center gap-2">
          <div className="relative h-10 w-10 shrink-0">
            <Image
              src="/logo.png"
              alt="Flourish Interiors logo"
              fill
              priority
              className="object-contain"
            />
          </div>
          <span className="text-lg font-extrabold tracking-tight text-[#3B2A4F]">
            Flourish{' '}
            <span className="bg-[linear-gradient(90deg,#C2467F,#8B5FB0)] bg-clip-text font-normal text-transparent">
              Interiors
            </span>
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/catalog"
            className="group inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-[#5B4A6E] transition-colors hover:bg-[#FFF0F6] hover:text-[#A63D77] sm:text-sm"
          >
            <Layers className="h-4 w-4 text-[#9D7FB5] transition-colors group-hover:text-[#A63D77]" />
            Catalog
          </Link>

          <Link
            href="/about"
            className="group inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-[#5B4A6E] transition-colors hover:bg-[#FFF0F6] hover:text-[#A63D77] sm:text-sm"
          >
            <Info className="h-4 w-4 text-[#9D7FB5] transition-colors group-hover:text-[#A63D77]" />
            About
          </Link>

          <a
            href="https://wa.me/923299906666"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 hidden items-center gap-1.5 rounded-full border border-white/70 bg-[linear-gradient(135deg,#FFAFCC,#FFC8DD)] px-4 py-2 text-xs font-semibold text-[#3B2A4F] shadow-[0_10px_24px_-12px_rgba(255,110,165,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-12px_rgba(255,110,165,0.85)] sm:inline-flex"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            Contact
          </a>
        </nav>
      </div>

      {/* lavender focus ring (scoped to navbar links) */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            header a:focus-visible{outline:2px solid #9D7FB5;outline-offset:3px;border-radius:999px}
          `,
        }}
      />
    </header>
  );
}
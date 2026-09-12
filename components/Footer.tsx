import Link from 'next/link';
import { BriefcaseBusiness, Camera, Globe2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-stone-100 border-t border-stone-800">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm flex items-center justify-center ring-1 ring-amber-200">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
                  <path d="M3 11.5L12 4l9 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5.5 10.5V19h13v-8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M10.5 19v-6h3v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="font-extrabold text-slate-100 text-lg">
                Flourish <span className="text-amber-400">Interiors</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 mb-4">
              Premium interior solutions including flooring, wall coverings, ceilings, window treatments, and doors for residential and commercial spaces.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/share/1EVHaAm5ZZ/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 text-slate-200 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-all duration-200 shadow-sm"
                aria-label="Facebook"
              >
                <Globe2 className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/flourishinteriorsandkitchen?utm_source=qr&stkn=Y3RwdTlzb2Jrc3Ji"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 text-slate-200 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-all duration-200 shadow-sm"
                aria-label="Instagram"
              >
                <Camera className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 text-slate-200 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-all duration-200 shadow-sm"
                aria-label="LinkedIn"
              >
                <BriefcaseBusiness className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/923299906666"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 text-slate-200 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-all duration-200 shadow-sm"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-slate-100 mb-4">Quick Links</h3>
            <nav className="space-y-3">
              <Link href="/" className="text-sm text-slate-400 hover:text-emerald-500 transition-colors block">
                Home
              </Link>
              <Link href="/catalog" className="text-sm text-slate-400 hover:text-emerald-500 transition-colors block">
                Catalog
              </Link>
              <Link href="/about" className="text-sm text-slate-400 hover:text-emerald-500 transition-colors block">
                About Us
              </Link>
              <Link href="/quote" className="text-sm text-slate-400 hover:text-emerald-500 transition-colors block">
                Quote Calculator
              </Link>
              <a href="#contact" className="text-sm text-slate-400 hover:text-emerald-500 transition-colors block">
                Contact
              </a>
            </nav>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-bold text-slate-100 mb-4">Products</h3>
            <nav className="space-y-3">
              <Link href="/catalog?category=flooring" className="text-sm text-slate-400 hover:text-emerald-500 transition-colors block">
                Flooring
              </Link>
              <Link href="/catalog?category=wall-coverings" className="text-sm text-slate-400 hover:text-emerald-500 transition-colors block">
                Wall Coverings
              </Link>
              <Link href="/catalog?category=ceiling" className="text-sm text-slate-400 hover:text-emerald-500 transition-colors block">
                Ceilings
              </Link>
              <Link href="/catalog?category=window-coverings" className="text-sm text-slate-400 hover:text-emerald-500 transition-colors block">
                Window Coverings
              </Link>
              <Link href="/catalog?category=doors" className="text-sm text-slate-400 hover:text-emerald-500 transition-colors block">
                Doors
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-slate-100 mb-4">Contact Us</h3>
            <div className="space-y-4">
              <a
                href="tel:+923299906666"
                className="flex items-start gap-3 text-sm text-slate-400 hover:text-emerald-500 transition-colors group"
              >
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>03299906666</span>
              </a>
              <a
                href="tel:+923364666696"
                className="flex items-start gap-3 text-sm text-slate-400 hover:text-emerald-500 transition-colors group"
              >
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>03364666696</span>
              </a>
              <a
                href="mailto:Flourish.interiors.pk@gmail.com"
                className="flex items-start gap-3 text-sm text-slate-400 hover:text-emerald-500 transition-colors group"
              >
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>Flourish.interiors.pk@gmail.com</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                  Grand Trunk (G.T.) Road, Zone 5,<br />
                  Federal Capital Islamabad, Pakistan<br />
                  <span className="text-xs text-stone-500">Serving clients all over Pakistan</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-stone-800" />

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="text-sm text-stone-400">
            &copy; {currentYear} Flourish Interiors. All rights reserved.
          </div>
          <div className="flex gap-4 md:justify-end">
            <Link href="#privacy" className="text-sm text-stone-400 hover:text-amber-500 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#terms" className="text-sm text-stone-400 hover:text-amber-500 transition-colors">
              Terms of Service
            </Link>
            <Link href="#sitemap" className="text-sm text-stone-400 hover:text-amber-500 transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Award,
  Users,
  Zap,
  Truck,
  ShieldCheck,
  ArrowUpRight,
  Layers,
  Sparkles,
  Grid,
  Eye,
  DoorClosed,
  Compass,
  UserCircle2,
  Quote,
} from 'lucide-react';

/* =========================================================
   PAGE-LOCAL CSS — keyframes, flooring textures, focus ring
   No theme tokens. No global classes. Zero floral anything.
========================================================= */

// const PAGE_CSS = `
// /* float + twinkle */
// // @keyframes about-float{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-14px) rotate(6deg)}}
// // @keyframes about-twinkle{0%,100%{opacity:.3;transform:scale(.85)}50%{opacity:.95;transform:scale(1.08)}}
// // .about-float{animation:about-float 9s ease-in-out infinite}
// // .about-twinkle{animation:about-twinkle 3.6s ease-in-out infinite}

// /* flooring textures (plank + parquet), fade at section edges */
// .about-tex{position:relative;isolation:isolate}
// .about-tex::before{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;background-repeat:repeat;opacity:.9;
//   -webkit-mask-image:linear-gradient(to bottom,transparent 0%,#000 18%,#000 82%,transparent 100%);
//   mask-image:linear-gradient(to bottom,transparent 0%,#000 18%,#000 82%,transparent 100%)}
// .about-tex-plank::before{background-size:300px 120px;
//   background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='80' viewBox='0 0 200 80' fill='none' stroke='%23CDB4DB' stroke-opacity='.45'%3E%3Cpath d='M0 .5H200M0 20.5H200M0 40.5H200M0 60.5H200'/%3E%3Cpath d='M.5 0V20M70.5 20V40M140.5 40V60M35.5 60V80'/%3E%3Cpath stroke-opacity='.22' d='M10 10q30-5 60 0t60 0M90 30q25 4 50 0t50 0M20 50q28-5 56 0t56 0M120 70q25 4 50 0'/%3E%3C/svg%3E")}
// .about-tex-parquet::before{background-size:64px 64px;
//   background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40' fill='none' stroke='%239D7FB5' stroke-opacity='.22'%3E%3Cpath d='M.5 0V40M20.5 0V40M0 .5H40M0 20.5H40'/%3E%3Cpath d='M0 10.5H20M30.5 0V20M10.5 20V40M20 30.5H40'/%3E%3C/svg%3E")}

// /* theme-aligned focus ring (lavender-deep) */
// main.about-page :focus-visible{outline:2px solid #9D7FB5;outline-offset:3px}

// @media (prefers-reduced-motion:reduce){
//   .about-float,.about-twinkle{animation:none!important}
// }
// `;

// /* =========================================================
//    INTERIOR / FURNITURE MOTIFS (server-safe SVGs)
// ========================================================= */

// function Lamp({
//   className = '',
//   style,
//   shade = '#FFAFCC',
//   glow = '#FFF8FB',
//   cord = '#9D7FB5',
// }: {
//   className?: string;
//   style?: React.CSSProperties;
//   shade?: string;
//   glow?: string;
//   cord?: string;
// }) {
//   return (
//     <svg
//       viewBox="0 0 100 140"
//       className={className}
//       style={style}
//       aria-hidden="true"
//     >
//       <line x1="50" y1="0" x2="50" y2="52" stroke={cord} strokeWidth="2" />
//       <path
//         d="M20 96 C20 60, 34 52, 50 52 C66 52, 80 60, 80 96 Z"
//         fill={shade}
//       />
//       <ellipse cx="50" cy="96" rx="22" ry="5" fill={glow} opacity="0.9" />
//       <path
//         d="M28 96 L72 96 L82 128 L18 128 Z"
//         fill={glow}
//         opacity="0.28"
//       />
//     </svg>
//   );
// }

// function PaintRoller({
//   className = '',
//   style,
//   roller = '#A2D2FF',
//   handle = '#9D7FB5',
//   stroke = '#FFC8DD',
// }: {
//   className?: string;
//   style?: React.CSSProperties;
//   roller?: string;
//   handle?: string;
//   stroke?: string;
// }) {
//   return (
//     <svg
//       viewBox="0 0 120 100"
//       className={className}
//       style={style}
//       aria-hidden="true"
//     >
//       <path
//         d="M6 84 Q30 74 60 82 T114 76"
//         stroke={stroke}
//         strokeWidth="7"
//         strokeLinecap="round"
//         fill="none"
//         opacity="0.85"
//       />
//       <rect x="22" y="20" width="58" height="20" rx="10" fill={roller} />
//       <path
//         d="M80 30 H92 V46"
//         stroke={handle}
//         strokeWidth="3"
//         fill="none"
//         strokeLinecap="round"
//       />
//       <rect x="86" y="46" width="12" height="30" rx="6" fill={handle} />
//     </svg>
//   );
// }

// function SwatchFan({
//   className = '',
//   style,
//   colors = ['#CDB4DB', '#FFC8DD', '#FFAFCC', '#BDE0FE', '#A2D2FF'],
// }: {
//   className?: string;
//   style?: React.CSSProperties;
//   colors?: string[];
// }) {
//   return (
//     <svg
//       viewBox="0 0 100 100"
//       className={className}
//       style={style}
//       aria-hidden="true"
//     >
//       {colors.map((c, i) => {
//         const deg = -60 + i * 30;
//         return (
//           <rect
//             key={i}
//             x="46"
//             y="6"
//             width="9"
//             height="46"
//             rx="3"
//             fill={c}
//             transform={`rotate(${deg} 50 56)`}
//           />
//         );
//       })}
//       <circle cx="50" cy="56" r="5" fill="#2E1F42" />
//       <circle cx="50" cy="56" r="2" fill="#FFF8FB" />
//     </svg>
//   );
// }

// function ArchOutline({
//   className = '',
//   style,
//   stroke = '#9D7FB5',
// }: {
//   className?: string;
//   style?: React.CSSProperties;
//   stroke?: string;
// }) {
//   return (
//     <svg
//       viewBox="0 0 100 140"
//       className={className}
//       style={style}
//       aria-hidden="true"
//     >
//       <path
//         d="M14 138 V56 A36 36 0 0 1 86 56 V138"
//         fill="none"
//         stroke={stroke}
//         strokeWidth="3"
//         strokeLinecap="round"
//       />
//     </svg>
//   );
// }

// function Sparkle({
//   className = '',
//   style,
//   color = '#FFAFCC',
// }: {
//   className?: string;
//   style?: React.CSSProperties;
//   color?: string;
// }) {
//   return (
//     <svg
//       viewBox="0 0 100 100"
//       className={className}
//       style={style}
//       aria-hidden="true"
//     >
//       <path
//         d="M50 0C54 30 70 46 100 50C70 54 54 70 50 100C46 70 30 54 0 50C30 46 46 30 50 0Z"
//         fill={color}
//       />
//     </svg>
//   );
// }

/* =========================================================
   HERO DATA
========================================================= */

interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  titleItalic: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  image: string;
}

const ABOUT_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'wooden-flooring',
    badge: 'Premium Surfaces',
    title: 'Warmth & Craftsmanship with',
    titleItalic: 'Solid Hardwood & Laminate.',
    description:
      'Engineered oak, German HDF laminate, and rigid-core SPC flooring — surfaces that carry a decade of foot traffic without carrying a scratch.',
    ctaText: 'Explore Flooring Catalog',
    ctaLink: '/catalog?category=flooring',
    image:
      'https://hallmarkfloors.com/wp-content/uploads/2018/11/Crestline-Solid-Stratton-Hickory-room.jpg',
  },
  {
    id: 'wall-panels',
    badge: 'Architectural Finishes',
    title: 'Texture & Elegance via',
    titleItalic: 'Decorative 3D Panels.',
    description:
      'Acoustic wood slatted paneling, 3D accents, and luxury wall treatments that turn a plain wall into the first thing people notice.',
    ctaText: 'View Wall Coverings',
    ctaLink: '/catalog?category=wall-coverings',
    image:
      'https://cdn.shopify.com/s/files/1/0285/0779/9624/files/decorative-wall-panels-blog-post-2-1.webp?v=1756980906',
  },
  {
    id: 'custom-interiors',
    badge: 'Complete Fit-Outs',
    title: 'Complete Solutions for',
    titleItalic: 'Residential & Commercial.',
    description:
      'Motorized roller blinds, ceiling systems, and PVC folding doors — supplied, fitted, and finished by one team, start to finish.',
    ctaText: 'Request Consultation',
    ctaLink: 'https://wa.me/923299906666',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop',
  },
];

/* =========================================================
   HERO
========================================================= */

function AboutHero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % ABOUT_HERO_SLIDES.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex(
      (prev) =>
        (prev - 1 + ABOUT_HERO_SLIDES.length) % ABOUT_HERO_SLIDES.length
    );
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const activeSlide = ABOUT_HERO_SLIDES[currentIndex];

  return (
    <section className="relative flex min-h-[85vh] w-full items-center justify-center overflow-hidden bg-[#2E1F42] px-4 py-20 text-[#E6D9F0] sm:px-6 lg:px-8">
      {/* background slides */}
      {ABOUT_HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive
                ? 'z-0 opacity-100'
                : 'pointer-events-none z-0 opacity-0'
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={idx === 0}
              className={`object-cover transition-transform duration-[8000ms] ease-out ${
                isActive ? 'scale-105' : 'scale-100'
              }`}
            />
            {/* plum scrims */}
            <div className="absolute inset-0 bg-[#2E1F42]/70" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2E1F42] via-transparent to-[#2E1F42]/50" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2E1F42]/85 via-[#2E1F42]/45 to-transparent" />
          </div>
        );
      })}

      {/* soft pastel glows + interior motifs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(255,175,204,0.35),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 bottom-0 h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(205,180,219,0.35),transparent_65%)]"
      />
      {/* <Lamp
        className="about-float pointer-events-none absolute right-[8%] top-[12%] hidden h-20 w-14 opacity-70 md:block"
        shade="#FFAFCC"
        glow="#FFC8DD"
        cord="#CDB4DB"
      />
      <SwatchFan
        className="about-float pointer-events-none absolute bottom-[18%] left-[4%] hidden h-16 w-16 opacity-60 lg:block"
        style={{ animationDelay: '-3s' }}
      />
      <Sparkle
        className="about-twinkle pointer-events-none absolute right-[18%] top-[28%] h-5 w-5"
        color="#FFAFCC"
      />
      <Sparkle
        className="about-twinkle pointer-events-none absolute bottom-[26%] left-[16%] h-4 w-4"
        color="#A2D2FF"
        style={{ animationDelay: '-1.4s' }}
      /> */}

      <div className="relative z-20 mx-auto flex min-h-[60vh] w-full max-w-7xl flex-col justify-between">
        <div className="my-auto max-w-3xl pt-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FFC8DD]/40 bg-[#FFC8DD]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#FFC8DD] backdrop-blur-md">
            <Compass className="h-3.5 w-3.5 text-[#FFAFCC]" />
            {activeSlide.badge}
          </div>

          <h1 className="mb-6 font-serif text-4xl font-light leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            {activeSlide.title}{' '}
            <span className="bg-[linear-gradient(90deg,#FFC8DD,#CDB4DB,#A2D2FF)] bg-clip-text font-normal italic text-transparent">
              {activeSlide.titleItalic}
            </span>
          </h1>

          <p className="mb-8 max-w-2xl text-lg font-light leading-relaxed text-[#E6D9F0] sm:text-xl">
            {activeSlide.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={activeSlide.ctaLink}
              className="rounded-full border border-white/70 bg-[linear-gradient(135deg,#FFAFCC,#FFC8DD)] px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-[#3B2A4F] shadow-[0_10px_28px_-12px_rgba(255,110,165,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-12px_rgba(255,110,165,0.9)]"
            >
              {activeSlide.ctaText}
            </Link>
            <Link
              href="#contact"
              className="rounded-full border border-white/35 bg-white/10 px-8 py-3.5 text-xs font-medium uppercase tracking-wider text-white backdrop-blur-md transition-colors hover:border-white/70 hover:bg-white/20"
            >
              Contact Designer
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/15 pt-8">
          <div className="flex items-center gap-2">
            {ABOUT_HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? 'w-8 bg-[#FFAFCC]'
                    : 'w-2 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              aria-label="Previous Slide"
              className="rounded-xl border border-white/25 bg-white/10 p-3 text-white/80 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#FFAFCC] hover:bg-[#FFAFCC] hover:text-[#3B2A4F]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next Slide"
              className="rounded-xl border border-white/25 bg-white/10 p-3 text-white/80 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#FFAFCC] hover:bg-[#FFAFCC] hover:text-[#3B2A4F]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function AboutPage() {
  const benefits = [
    {
      icon: Award,
      title: 'Premium Quality',
      description:
        'Imported materials from certified manufacturers across China, Germany, Turkey, Switzerland, and Korea.',
    },
    {
      icon: Zap,
      title: 'Fast Installation',
      description:
        'Professional installation teams with years of experience ensuring timely project completion.',
    },
    {
      icon: Truck,
      title: 'Reliable Delivery',
      description:
        'Quick and dependable delivery across Islamabad, Rawalpindi, and Taxila with careful handling and proper packaging for every project.',
    },
    {
      icon: ShieldCheck,
      title: 'Warranty & Support',
      description:
        'Comprehensive warranty on all products with dedicated after-sales support and maintenance.',
    },
    {
      icon: Users,
      title: 'Expert Consultation',
      description:
        'Experienced professionals providing design recommendations tailored to your space.',
    },
    {
      icon: CheckCircle2,
      title: 'Custom Solutions',
      description:
        'Personalized interior solutions tailored to your specific architectural requirements and budget.',
    },
  ];

  const values = [
    {
      title: 'Quality First',
      description:
        'We never compromise on quality, sourcing materials directly from trusted international manufacturers.',
    },
    {
      title: 'Customer Satisfaction',
      description:
        'Your satisfaction is our priority. We provide seamless service from consultation to final handover.',
    },
    {
      title: 'Design Innovation',
      description:
        'We stay updated with global design trends and continuous developments in surface technology.',
    },
    {
      title: 'Uncompromised Integrity',
      description:
        'Clear communication and reliable project timelines across every build.',
    },
  ];

  const products = [
    {
      name: 'Flooring',
      desc: 'Solid wood, German HDF laminate, SPC rigid core, vinyl & specialty flooring',
      icon: Layers,
    },
    {
      name: 'Wall Coverings',
      desc: 'Imported wallpapers, custom murals, decorative 3D panels & acoustic walls',
      icon: Sparkles,
    },
    {
      name: 'Ceilings',
      desc: 'False ceiling systems, gypsum boards, dumpa acoustic tiles & POP finishes',
      icon: Grid,
    },
    {
      name: 'Window Coverings',
      desc: 'Motorized roller blinds, wooden blinds, zebra blinds, custom curtains & drapes',
      icon: Eye,
    },
    {
      name: 'Doors',
      desc: 'PVC folding doors, solid wooden doors, aluminum sliding doors & hardware',
      icon: DoorClosed,
    },
  ];

  return (
    <main className="about-page min-h-screen bg-[#FFF8FB] font-sans text-[#3B2A4F] antialiased">
      <style/>

      {/* =====================================================
          ANIMATED HERO
      ===================================================== */}
      <AboutHero />

      {/* =====================================================
          MISSION & VISION — plank floor texture
      ===================================================== */}
      <section className="about-tex about-tex-plank bg-[#FFF8FB] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-[#A63D77]">
                Our Purpose
              </span>
              <h2 className="mb-6 font-serif text-3xl font-light text-[#3B2A4F] md:text-4xl">
                Our Mission &amp; Vision
              </h2>
              <p className="mb-4 leading-relaxed text-[#5B4A6E]">
                Flourish Interiors exists for one reason: spaces should feel as
                good as they look. We deal in solid hardwood flooring,
                German-engineered HDF laminate, rigid-core SPC vinyl, and
                architectural wall paneling — sourced directly from certified
                manufacturers across Germany, Turkey, Switzerland, Korea, and
                China, not resold through layers of middlemen. That means
                better pricing, verified quality, and surfaces built to hold up
                under real life, not just showroom lighting.
              </p>
              <p className="mb-4 leading-relaxed text-[#5B4A6E]">
                From concept to final handover, we manage the entire journey
                ourselves — design consultation, material selection,
                procurement, and precision installation — for architects,
                developers, homeowners, and businesses across Islamabad,
                Rawalpindi, and Taxila. We don&apos;t outsource the parts that
                matter: every project gets a crew that has laid this exact
                material before, because a floor, a wall, or a ceiling is only
                as good as the hands that install it.
              </p>
              <p className="leading-relaxed text-[#5B4A6E]">
                Our vision reaches beyond any single project. We&apos;re
                building the name people call first — the supplier architects
                trust to match the sample, the timeline they can plan around,
                and the finish that still looks right five years after the crew
                has packed up and gone home.
              </p>
            </div>

            <div className="relative rounded-3xl border border-[#EBD9F1] bg-[#F4ECF8] p-10 text-center shadow-[0_14px_34px_-16px_rgba(157,127,181,0.5)]">
              {/* <PaintRoller
                className="about-float pointer-events-none absolute -right-6 -top-6 h-16 w-16 opacity-80"
                style={{ animationDelay: '-2s' }}
              /> */}
              <div>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#CDB4DB] bg-[linear-gradient(135deg,#FFC8DD,#CDB4DB)]">
                  <Award className="h-8 w-8 text-[#3B2A4F]" />
                </div>
                <h3 className="mb-2 font-serif text-xl text-[#3B2A4F]">
                  Uncompromising Quality
                </h3>
                <p className="mx-auto max-w-xs text-sm text-[#5B4A6E]">
                  Hand-selected materials imported from certified international
                  suppliers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          SERVICE AREA — soft baby blue band
      ===================================================== */}
      <section className="border-y border-[#CDE2FA] bg-[#EAF4FF] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-[#A63D77]">
              Service Area
            </span>
            <h2 className="mb-4 font-serif text-3xl font-light text-[#3B2A4F] md:text-4xl">
              Across Pakistan
            </h2>
            <p className="text-base leading-relaxed text-[#5B4A6E] md:text-lg">
              We provide premium interior materials, design guidance, and
              professional installation services across Pakistan. Chat with our team
              today to discuss your flooring, wall coverings, ceiling, or
              window treatment requirements in your area.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY CHOOSE US — parquet texture, lavender tint
      ===================================================== */}
      <section className="about-tex about-tex-parquet border-y border-[#EBD9F1] bg-[#F4ECF8] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-[#A63D77]">
              The Flourish Difference
            </span>
            <h2 className="mb-3 font-serif text-3xl font-light text-[#3B2A4F] md:text-4xl">
              Why Choose Flourish Interiors
            </h2>
            <p className="mx-auto max-w-2xl text-[#5B4A6E]">
              Global materials. Local mastery. Trusted by homeowners,
              architects, and businesses across Pakistan.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="group rounded-2xl border border-[#EBD9F1] bg-white p-6 shadow-[0_8px_24px_-16px_rgba(157,127,181,0.4)] transition-all duration-500 hover:-translate-y-2 hover:border-[#FFAFCC] hover:shadow-[0_22px_46px_-18px_rgba(255,110,165,0.5)]"
                >
                  <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#FFC8DD,#CDB4DB)] text-[#3B2A4F] transition-colors group-hover:bg-[linear-gradient(135deg,#FFAFCC,#CDB4DB)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mb-2 font-serif text-lg text-[#3B2A4F] transition-colors group-hover:text-[#A63D77]">
                    {benefit.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5B4A6E]">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          MATERIAL RANGE — plain white
      ===================================================== */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-[#A63D77]">
              Comprehensive Portfolio
            </span>
            <h2 className="mb-3 font-serif text-3xl font-light text-[#3B2A4F] md:text-4xl">
              Our Material Range
            </h2>
            <p className="mx-auto max-w-2xl text-[#5B4A6E]">
              Floors, walls, ceilings, windows, doors one supplier, one
              standard, zero compromises.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => {
              const ProductIcon = product.icon;
              return (
                <div
                  key={index}
                  className="group rounded-2xl border border-[#EBD9F1] bg-[#FFF8FB] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#FFAFCC] hover:shadow-[0_22px_46px_-18px_rgba(255,110,165,0.35)]"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#CDB4DB] bg-white">
                    <ProductIcon className="h-6 w-6 text-[#9D7FB5] transition-colors group-hover:text-[#A63D77]" />
                  </div>
                  <h3 className="mb-2 font-serif text-xl text-[#3B2A4F] transition-colors group-hover:text-[#A63D77]">
                    {product.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5B4A6E]">
                    {product.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 rounded-full bg-[#2E1F42] px-8 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3B2A4F] hover:shadow-[0_16px_30px_-14px_rgba(46,31,66,0.7)]"
            >
              Explore Our Catalog
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================
          CORE VALUES — deep plum (mirrors homepage dark section)
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#2E1F42] py-16 text-[#E6D9F0] md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/4 h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(255,175,204,0.35),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 bottom-0 h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(205,180,219,0.35),transparent_65%)]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <h2 className="mb-3 font-serif text-3xl font-light text-white md:text-4xl">
              Our Core Values
            </h2>
            <p className="mx-auto max-w-xl text-[#CDB4DB]">
              The principles that guide every project and customer interaction
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {values.map((value, index) => (
              <div
                key={index}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#FFAFCC]/50 hover:bg-white/[0.08]"
              >
                <CheckCircle2 className="mt-0.5 h-6 w-6 flex-shrink-0 text-[#FFAFCC]" />
                <div>
                  <h3 className="mb-2 font-serif text-xl text-white">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#CDB4DB]">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          LEADERSHIP — CEO
      ===================================================== */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-[#A63D77]">
              Leadership
            </span>
            <h2 className="mb-3 font-serif text-3xl font-light text-[#3B2A4F] md:text-4xl">
              Meet Our CEO
            </h2>
            <p className="mx-auto max-w-2xl text-[#5B4A6E]">
              The vision behind Flourish Interiors, and the standard every
              project is held to.
            </p>
          </div>

          <div className="grid items-center gap-10 rounded-3xl border border-[#EBD9F1] bg-[#FFF8FB] p-8 shadow-[0_8px_24px_-16px_rgba(157,127,181,0.4)] md:grid-cols-5 md:gap-14 md:p-12">
            {/* photo placeholder */}
            <div className="flex justify-center md:col-span-2">
              <div className="relative flex h-56 w-56 flex-col items-center justify-center rounded-3xl border-2 border-dashed border-[#CDB4DB] bg-[#F4ECF8] text-[#9D7FB5] md:h-64 md:w-64">
                {/*
                  TODO: Replace with real photo:
                  <Image src="/images/ceo-photo.jpg" alt="Omar Zulfiqar" fill className="object-cover rounded-3xl" />
                */}
                <UserCircle2 className="mb-2 h-16 w-16" strokeWidth={1.25} />
                <span className="text-xs uppercase tracking-wider">
                  Photo Coming Soon
                </span>
                {/* <ArchOutline
                  className="pointer-events-none absolute -bottom-4 -right-4 h-16 w-12 opacity-60"
                  stroke="#FFAFCC"
                /> */}
              </div>
            </div>

            {/* bio */}
            <div className="md:col-span-3">
              <Quote className="mb-3 h-8 w-8 text-[#FFAFCC]" />
              <p className="mb-6 font-serif text-lg italic leading-relaxed text-[#3B2A4F] sm:text-xl">
                &ldquo;Every surface we install carries our name. That&apos;s
                why we treat every project big or small like it&apos;s the
                only one that matters.&rdquo;
              </p>
              <h3 className="mb-1 font-serif text-2xl text-[#3B2A4F]">
                Omar Zulfiqar
              </h3>
              <p className="mb-4 text-sm font-medium uppercase tracking-wider text-[#A63D77]">
                Founder &amp; CEO
              </p>
              <p className="leading-relaxed text-[#5B4A6E]">
                Omar Zulfiqar founded Flourish Interiors on a simple belief:
                the surfaces of a space shape how it feels to live and work in
                it. With years of hands-on experience across the interior
                materials industry, he built direct relationships with
                certified manufacturers across Germany, Turkey, Switzerland,
                Korea, and China cutting out the middlemen and putting
                quality control back in Flourish&apos;s hands. Today, that same
                standard sits behind every plank, panel, and finish the company
                delivers.
              </p>

              <div className="mt-6 rounded-2xl border border-[#FFC8DD]/70 bg-[#FFF0F6] p-6">
                <h4 className="mb-2 font-serif text-xl text-[#3B2A4F]">
                  A Message from Our Founder &amp; Creative Director
                </h4>
                <p className="leading-relaxed text-[#5B4A6E]">
                  For me, interior design has never been just about filling a
                  space it is about how colors, textures, and light transform
                  the way we feel at home. I left the conventional corporate
                  path to follow a singular passion: pushing the boundaries of
                  traditional surface finishing and interior materials.
                </p>
                <p className="mt-3 leading-relaxed text-[#5B4A6E]">
                  We founded this space to challenge the standard approach to
                  home furnishing. Every material, tile, and palette in our
                  collection is handpicked to encourage curiosity and spark
                  bold choices. We don&apos;t just supply materials; we partner
                  with you to reimagine what your space can become. Welcome to
                  a new perspective on design.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          EXPERIENCE — plank texture
      ===================================================== */}
      <section className="about-tex about-tex-plank bg-[#FFF8FB] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="relative flex items-center justify-center rounded-3xl border border-[#EBD9F1] bg-[#F4ECF8] p-10 text-center shadow-[0_14px_34px_-16px_rgba(157,127,181,0.4)]">
              {/* <Lamp
                className="about-float pointer-events-none absolute -top-8 left-6 h-20 w-14 opacity-80"
                shade="#A2D2FF"
                glow="#BDE0FE"
                cord="#9D7FB5"
              /> */}
              <div>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#BDE0FE] bg-[linear-gradient(135deg,#BDE0FE,#A2D2FF)]">
                  <Users className="h-8 w-8 text-[#3B2A4F]" />
                </div>
                <h3 className="mb-2 font-serif text-xl text-[#3B2A4F]">
                  Dedicated Craftsmen
                </h3>
                <p className="mx-auto max-w-xs text-sm text-[#5B4A6E]">
                  Skilled installation crews trained for specialized wall and
                  floor finishes.
                </p>
              </div>
            </div>

            <div>
              <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-[#A63D77]">
                Proven Track Record
              </span>
              <h2 className="mb-6 font-serif text-3xl font-light text-[#3B2A4F] md:text-4xl">
                Experience &amp; Expertise
              </h2>
              <p className="mb-6 leading-relaxed text-[#5B4A6E]">
                Our team brings extensive expertise in the interior design and
                surface material industry. We work directly with leading
                international brands to supply top-tier interior products.
              </p>
              <ul className="space-y-3">
                {[
                  'Direct procurement from premium international manufacturers',
                  'Certified installation technicians for seamless finish',
                  'Free design consultation and site assessments',
                  'Dedicated customer support and ongoing service',
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 text-sm text-[#3B2A4F]"
                  >
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-[#9D7FB5]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CONTACT CTA — pastel gradient band
      ===================================================== */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[linear-gradient(115deg,#FFC8DD_0%,#FFAFCC_32%,#CDB4DB_68%,#A2D2FF_100%)] py-16 md:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/4 h-[20rem] w-[20rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.6),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.6),transparent_65%)]"
        />
        {/* <SwatchFan
          className="about-float pointer-events-none absolute -right-4 top-12 hidden h-20 w-20 opacity-60 md:block"
          style={{ animationDelay: '-4s' }}
          colors={['#FFFFFF', '#FFC8DD', '#FFAFCC', '#CDB4DB', '#A2D2FF']}
        /> */}

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/55 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#3B2A4F]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D94F8C] shadow-[0_0_0_3px_rgba(255,175,204,0.4)]" />
            Get Started
          </span>

          <h2 className="mb-4 mt-5 font-serif text-3xl font-light text-[#3B2A4F] md:text-4xl">
            Ready to Transform Your Space?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-[#3B2A4F]">
            One conversation is all it takes to start. Reach out today for a
            free consultation and a quote built around your space, not a
            template.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/923299906666"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#2E1F42] px-8 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3B2A4F] hover:shadow-[0_16px_30px_-14px_rgba(46,31,66,0.7)]"
            >
              WhatsApp Us
            </a>
            <a
              href="mailto:Flourish.interiors.pk@gmail.com"
              className="inline-flex items-center justify-center rounded-full border-[1.5px] border-[#2E1F42] bg-white/80 px-8 py-3.5 font-semibold text-[#2E1F42] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_12px_26px_-14px_rgba(46,31,66,0.45)]"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
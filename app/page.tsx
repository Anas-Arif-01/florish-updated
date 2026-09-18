'use client';

import React, {
  useMemo,
  useState,
  useRef,
  useEffect,
  useCallback,
} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import MaterialHero from '@/components/MaterialHero';
import { PRODUCTS } from '@/data/products';
import {
  Layers,
  Sparkles,
  Grid,
  Eye,
  DoorClosed,
  ArrowUpRight,
  Star,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  MessageCircle,
  HelpCircle,
  FileText,
  BadgeCheck,
  Phone,
} from 'lucide-react';

/* =========================================================
   WHATSAPP
========================================================= */

const WHATSAPP_NUMBER = '923299906666';
const PHONE_DISPLAY = '+92 329 9906666';

function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function openWhatsApp(message: string) {
  window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
}

function getProductWhatsAppMessage(
  product: (typeof PRODUCTS)[number],
  intent: 'quote' | 'sample' | 'details'
) {
  if (intent === 'sample') {
    return `Hi! I would like to request a physical sample for "${product.title}". Please share the availability and process.`;
  }
  if (intent === 'quote') {
    return `Hi! I would like to request a quotation for "${product.title}". Please share pricing, availability, and installation details.`;
  }
  return `Hi! I am interested in "${product.title}". Please share more information about the material, finish, and available options.`;
}

/* =========================================================
   TYPES
========================================================= */

type Product = (typeof PRODUCTS)[number];

/* =========================================================
   ANIMATION HOOKS
========================================================= */

function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.unobserve(entry.target);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px', ...options }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, inView };
}

function useCountUp(target: number, start: boolean, duration = 1600) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();

    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);

  return value;
}

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 700ms cubic-bezier(.2,.7,.2,1) ${delay}ms, transform 700ms cubic-bezier(.2,.7,.2,1) ${delay}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}

function CountBadge({
  target,
  suffix = '',
}: {
  target: number;
  suffix?: string;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const count = useCountUp(target, inView, 1800);
  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

function InlineStat({
  target,
  suffix = '',
  label,
}: {
  target: number;
  suffix?: string;
  label: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const count = useCountUp(target, inView);
  return (
    <div ref={ref}>
      <div className="text-2xl font-semibold tracking-tight text-amber-700 tabular-nums sm:text-3xl md:text-4xl">
        {count}
        <span>{suffix}</span>
      </div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.12em] text-stone-500 sm:text-xs">
        {label}
      </div>
    </div>
  );
}

/* =========================================================
   STATS
========================================================= */

const STATS = [
  { value: '33+', label: 'Years of Artistry' },
  { value: '500+', label: 'Homes Styled' },
  { value: '30+', label: 'Product Types' },
  { value: '100%', label: 'Custom Fit' },
];

/* =========================================================
   CATEGORIES
========================================================= */

const CATEGORIES = [
  {
    title: 'Flooring',
    slug: 'flooring',
    desc: 'Solid Wood, German HDF Laminate, SPC Rigid Core, Vinyl & Specialty Flooring',
    icon: Layers,
    count: '10+ Types',
    featured: true,
  },
  {
    title: 'Wall Coverings',
    slug: 'wall-coverings',
    desc: 'Imported Wallpapers, Custom Murals, Decorative 3D Panels & Architectural Wall Treatments',
    icon: Sparkles,
    count: '5+ Categories',
    featured: true,
  },
  {
    title: 'Ceilings',
    slug: 'ceiling',
    desc: 'False Ceiling Systems, Gypsum Boards, Acoustic Tiles & POP Finishes',
    icon: Grid,
    count: '4+ Styles',
    featured: false,
  },
  {
    title: 'Window Coverings',
    slug: 'window-coverings',
    desc: 'Motorized Roller Blinds, Wooden Blinds, Zebra Blinds, Custom Curtains & Drapes',
    icon: Eye,
    count: '9+ Types',
    featured: false,
  },
  {
    title: 'Doors',
    slug: 'doors',
    desc: 'PVC Folding Doors, Solid Wooden Doors, Aluminium Sliding Doors & Premium Hardware',
    icon: DoorClosed,
    count: '3+ Materials',
    featured: false,
  },
];

/* =========================================================
   FAQS
========================================================= */

const FAQS = [
  {
    question: 'Can I see or feel a material before I order it?',
    answer:
      'Yes. After your initial consultation, our team can arrange physical samples for you to review, allowing you to judge the texture, finish, and color in your own space before committing.',
  },
  {
    question: 'Do you handle installation, or just supply the material?',
    answer:
      'We handle both. Our installation teams fit the materials we supply, with warranty and after-sales support available for completed projects.',
  },
  {
    question: 'Where do your materials come from?',
    answer:
      'We source and import materials from manufacturers across China, Germany, Turkey, Switzerland, and Korea, selecting products based on finish, application, and durability.',
  },
  {
    question: 'Which areas do you serve?',
    answer:
      'We provide interior materials, design guidance, supply, and installation services across Pakistan.',
  },
  {
    question: 'Can I request a quotation for a complete project?',
    answer:
      'Yes. Contact our team with your project requirements, approximate dimensions, preferred materials, and location. We can then guide you through suitable options and prepare a quotation.',
  },
];

/* =========================================================
   TESTIMONIALS
========================================================= */

const TESTIMONIALS = [
  {
    name: 'Ansar Javed',
    meta: 'Homeowner, Islamabad',
    rating: 5,
    content:
      'An exceptional experience with Flourish Interiors. The team was cooperative, committed, and genuinely focused on delivering quality products and a smooth process from start to finish.',
    reviewUrl: 'https://share.google/jU3Y6ub9wZ5hzKSUj',
  },
  {
    name: 'Farooqmalaysia21',
    meta: 'Interior Client',
    rating: 5,
    content:
      'From the moment we visited, we were impressed by the wide range of premium materials and the helpful guidance throughout the selection process.',
    reviewUrl: 'https://share.google/1A5oGTX9ha543zXOo',
  },
  {
    name: 'Sabih Qazi',
    meta: 'Residential Project',
    rating: 5,
    content:
      'Excellent experience with very professional people. They guided us very well and made the entire journey feel easy and stress-free.',
    reviewUrl: 'https://share.google/kGrnBsgE4CFBEdDXK',
  },
  {
    name: 'Adnan Shamim',
    meta: 'Wall Design Client',
    rating: 5,
    content:
      'The wall designs and installation quality were outstanding. The team helped us choose the right look for our space and executed it beautifully.',
    reviewUrl: 'https://share.google/jU3Y6ub9wZ5hzKSUj',
  },
  {
    name: 'Sana Bilal',
    meta: 'Villa Owner',
    rating: 5,
    content:
      'Our experience was smooth, professional, and incredibly detailed. The recommendations were practical and the final finish exceeded expectations.',
    reviewUrl: 'https://share.google/AHiteHXpcIRKfsiTS',
  },
  {
    name: 'Hammad Raza',
    meta: 'Office Renovation',
    rating: 5,
    content:
      'We wanted a premium yet functional finish for our office and Flourish Interiors delivered exactly that with thoughtful guidance and quality products.',
  },
];

/* =========================================================
   HELPERS
========================================================= */

function getCategoryImage(slug: string) {
  return PRODUCTS.find((product) => product.category === slug)?.image;
}

/* =========================================================
   SPEC ROW
========================================================= */

function SpecRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;

  return (
    <div className="flex items-center justify-between gap-4 border-b border-stone-200 py-2 last:border-b-0">
      <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-stone-400">
        {label}
      </span>
      <span className="max-w-[60%] text-right text-xs font-medium text-stone-700">
        {value}
      </span>
    </div>
  );
}

/* =========================================================
   PRODUCT CARD
========================================================= */

function ProductCard({ product }: { product: Product }) {
  const price = (product as any).price ?? 'Request Quote';

  return (
    <article className="group relative flex h-full w-[260px] flex-shrink-0 flex-col overflow-hidden border border-stone-200 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-amber-300 hover:shadow-2xl sm:w-[280px] lg:w-[320px]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 260px, 320px"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
        />

        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

        <div className="absolute left-3 top-3">
          <span className="bg-white/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-stone-700 shadow-sm backdrop-blur-sm">
            {product.subCategory}
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            openWhatsApp(getProductWhatsAppMessage(product, 'details'))
          }
          aria-label={`Ask about ${product.title} on WhatsApp`}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-white/95 text-stone-700 shadow-sm transition-all duration-300 hover:scale-110 hover:border-amber-600 hover:bg-amber-600 hover:text-white"
        >
          <MessageCircle className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-base font-bold text-stone-900 sm:text-lg">
            {price}
          </span>
          <span className="text-[10px] uppercase tracking-[0.14em] text-amber-700">
            {product.category}
          </span>
        </div>

        <Link href={`/catalog/${product.slug}`} className="mt-2 block">
          <h3 className="line-clamp-2 text-base font-semibold tracking-tight text-stone-900 transition-colors group-hover:text-amber-700">
            {product.title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-xs leading-5 text-stone-600">
          {product.description}
        </p>

        <div className="mt-4 border-t border-stone-200">
          <SpecRow label="Material" value={product.specs?.material} />
          <SpecRow label="Finish" value={product.specs?.finish} />
          <SpecRow label="Origin" value={product.specs?.origin} />
          <SpecRow label="Style" value={product.specs?.style} />
          <SpecRow label="Color" value={product.specs?.color} />
        </div>

        <div className="mt-auto pt-4">
          <div className="grid grid-cols-2 gap-2">
            <Link
              href={`/catalog/${product.slug}`}
              className="flex items-center justify-center border border-stone-300 px-3 py-2.5 text-[11px] font-semibold text-stone-800 transition-all duration-300 hover:border-stone-900 hover:bg-stone-900 hover:text-white"
            >
              View Details
            </Link>

            <button
              type="button"
              onClick={() =>
                openWhatsApp(getProductWhatsAppMessage(product, 'quote'))
              }
              className="flex items-center justify-center gap-1.5 bg-stone-900 px-3 py-2.5 text-[11px] font-semibold text-white transition-all duration-300 hover:scale-[1.03] hover:bg-amber-700"
            >
              <FileText className="h-3.5 w-3.5" />
              Quote
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              openWhatsApp(getProductWhatsAppMessage(product, 'sample'))
            }
            className="mt-3 flex w-full items-center justify-center gap-1 text-[11px] font-semibold text-amber-700 transition-all duration-300 hover:gap-2 hover:text-amber-900"
          >
            Request a Sample
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

/* =========================================================
   PRODUCT CAROUSEL (drag + snap + arrows)
========================================================= */

function ProductCarousel({ products }: { products: Product[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const updateArrows = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateArrows();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    return () => {
      el.removeEventListener('scroll', updateArrows);
      window.removeEventListener('resize', updateArrows);
    };
  }, [updateArrows, products]);

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.85;
    el.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  const isDown = useRef(false);
  const startX = useRef(0);
  const startScroll = useRef(0);

  const onMouseDown = (e: React.MouseEvent) => {
    isDown.current = true;
    startX.current = e.pageX;
    startScroll.current = scrollRef.current?.scrollLeft ?? 0;
    scrollRef.current?.classList.add('cursor-grabbing');
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDown.current || !scrollRef.current) return;
    e.preventDefault();
    const walk = e.pageX - startX.current;
    scrollRef.current.scrollLeft = startScroll.current - walk;
  };

  const onMouseUp = () => {
    isDown.current = false;
    scrollRef.current?.classList.remove('cursor-grabbing');
  };

  return (
    <div className="relative">
      <div className="absolute -top-14 right-0 hidden items-center gap-2 sm:flex">
        <button
          type="button"
          onClick={() => scroll('left')}
          disabled={!canLeft}
          aria-label="Scroll left"
          className={`flex h-10 w-10 items-center justify-center border bg-white text-stone-700 transition-all duration-300 ${
            canLeft
              ? 'border-stone-300 opacity-100 hover:-translate-x-0.5 hover:border-amber-500 hover:bg-amber-50'
              : 'border-stone-200 opacity-40'
          }`}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => scroll('right')}
          disabled={!canRight}
          aria-label="Scroll right"
          className={`flex h-10 w-10 items-center justify-center border bg-white text-stone-700 transition-all duration-300 ${
            canRight
              ? 'border-stone-300 opacity-100 hover:translate-x-0.5 hover:border-amber-500 hover:bg-amber-50'
              : 'border-stone-200 opacity-40'
          }`}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div
        ref={scrollRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        className="scrollbar-hide flex cursor-grab select-none gap-3 overflow-x-auto pb-4 sm:gap-4"
        style={{
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{ scrollSnapAlign: 'start' }}
            className="animate-carousel-in"
          >
            <ProductCard product={p} />
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-center gap-2 sm:hidden">
        <button
          type="button"
          onClick={() => scroll('left')}
          disabled={!canLeft}
          aria-label="Scroll left"
          className={`flex h-10 w-10 items-center justify-center border bg-white text-stone-700 transition-all ${
            canLeft
              ? 'border-stone-300 hover:border-amber-500 hover:bg-amber-50'
              : 'border-stone-200 opacity-40'
          }`}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => scroll('right')}
          disabled={!canRight}
          aria-label="Scroll right"
          className={`flex h-10 w-10 items-center justify-center border bg-white text-stone-700 transition-all ${
            canRight
              ? 'border-stone-300 hover:border-amber-500 hover:bg-amber-50'
              : 'border-stone-200 opacity-40'
          }`}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   SPECIALTIES — LIGHT (Image + floating badge + inline stats)
========================================================= */

function SpecialtiesSection() {
  return (
    <section className="bg-[#faf9f7] py-16 sm:py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-stone-100">
                <Image
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85&auto=format&fit=crop"
                  alt="Elegant interior with warm wooden flooring and modern furnishings"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              </div>

              <div className="absolute -bottom-6 right-2 flex h-28 w-36 flex-col items-center justify-center bg-amber-700 px-3 text-center shadow-2xl sm:-right-6 sm:h-32 sm:w-40 md:h-36 md:w-44">
                <div className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                  <CountBadge target={33} suffix="+" />
                </div>
                <div className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-amber-100 sm:text-[10px]">
                  Years of Artistry
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-700 sm:text-[11px] sm:tracking-[0.25em]">
                Our Specialties
              </span>

              <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-tight text-stone-950 sm:text-4xl md:text-5xl lg:text-6xl">
                Transforming Houses
                <br />
                into <em className="font-serif italic text-amber-700">Homes.</em>
              </h2>

              <div className="mt-6 h-px w-16 bg-amber-600" />

              <p className="mt-6 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
                At Flourish Interiors, we believe a home is more than walls and
                floors — it is the canvas of a life well lived. Every material we
                source, every panel we install, every finish we recommend, is a
                quiet promise of comfort, durability and timeless taste.
              </p>

              <p className="mt-4 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
                From sourcing the finest imported materials to the final brush
                of finish, our team treats your space with the reverence it
                deserves. Serving Pakistan with premium interior solutions.
              </p>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-stone-200 pt-6 sm:gap-6">
                <InlineStat target={500} suffix="+" label="Homes Styled" />
                <InlineStat target={200} suffix="+" label="Designs" />
                <InlineStat target={100} suffix="%" label="Custom Fit" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   VERTICAL IMAGE MARQUEE
========================================================= */

function VerticalImageMarquee({ images }: { images: string[] }) {
  const half = Math.ceil(images.length / 2);
  const colA = images.slice(0, half);
  const colB = images.slice(half);

  return (
    <div className="relative grid h-[420px] grid-cols-2 gap-3 overflow-hidden sm:h-[480px] sm:gap-4 md:h-[560px] lg:h-[620px]">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-stone-950 to-transparent sm:h-24" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-stone-950 to-transparent sm:h-24" />

      <div className="marquee-col marquee-up flex flex-col gap-3 sm:gap-4">
        {[...colA, ...colA].map((src, i) => (
          <div
            key={`a-${i}`}
            className="relative h-36 w-full flex-shrink-0 overflow-hidden rounded-lg bg-stone-900/40 sm:h-44 md:h-52"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(max-width: 768px) 40vw, 25vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="marquee-col marquee-down flex flex-col gap-3 sm:gap-4">
        {[...colB, ...colB].map((src, i) => (
          <div
            key={`b-${i}`}
            className="relative h-36 w-full flex-shrink-0 overflow-hidden rounded-lg bg-stone-900/40 sm:h-44 md:h-52"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(max-width: 768px) 40vw, 25vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   SPECIALTIES — DARK (Marquee + CTAs)
========================================================= */

function SpecialtiesDarkSection() {
  const collageImages = useMemo(
    () => PRODUCTS.slice(0, 12).map((p) => p.image).filter(Boolean),
    []
  );

  return (
    <section className="relative overflow-hidden bg-stone-950 py-16 text-white sm:py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="max-w-xl">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-400 sm:text-[11px] sm:tracking-[0.25em]">
                Our Specialties
              </span>

              <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
                Transforming Houses
                <br />
                into <em className="font-serif italic text-amber-400">Homes.</em>
              </h2>

              <p className="mt-6 text-sm leading-7 text-stone-300 sm:text-base">
                At Flourish Interiors, we believe a home is more than walls and
                floors — it is the canvas of a life well lived. Every material
                we source, every panel we install, every finish we recommend, is
                a quiet promise of comfort, durability and timeless taste.
              </p>

              <p className="mt-4 text-sm leading-7 text-stone-300 sm:text-base">
                From sourcing the finest imported materials to the final brush
                of finish, our team treats your space with the reverence it
                deserves. Serving Pakistan with premium interior solutions.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={() =>
                    openWhatsApp(
                      'Hi! I would like to chat about my interior project.'
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-stone-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-stone-100 hover:shadow-xl"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Chat
                </button>

                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-transparent px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/5"
                >
                  <Phone className="h-4 w-4" />
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <VerticalImageMarquee images={collageImages} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   MAIN HOMEPAGE
========================================================= */

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  const featuredProducts = filteredProducts.slice(0, 12);

  const testimonialGroups = useMemo(() => {
    const groups: (typeof TESTIMONIALS)[] = [];
    for (let i = 0; i < TESTIMONIALS.length; i += 4) {
      groups.push(TESTIMONIALS.slice(i, i + 4));
    }
    return groups;
  }, []);

  const currentTestimonialGroup =
    testimonialGroups[testimonialIndex] ?? testimonialGroups[0];

  const nextTestimonials = () =>
    setTestimonialIndex((c) => (c + 1) % testimonialGroups.length);

  const prevTestimonials = () =>
    setTestimonialIndex(
      (c) => (c - 1 + testimonialGroups.length) % testimonialGroups.length
    );

  useEffect(() => {
    if (testimonialGroups.length <= 1) return;
    const id = setInterval(() => {
      setTestimonialIndex((c) => (c + 1) % testimonialGroups.length);
    }, 5500);
    return () => clearInterval(id);
  }, [testimonialGroups.length]);

  const transformationProducts = PRODUCTS.slice(0, 6);

  return (
    <main className="min-h-screen bg-[#faf9f7] font-sans text-stone-900 antialiased">
      <MaterialHero />

      {/* SPECIALTIES — LIGHT */}
      <SpecialtiesSection />

      {/* CURATED COLLECTIONS */}
      <section className="bg-white py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 text-center sm:mb-12">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-700 sm:text-[11px]">
                Service Showcase
              </span>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl md:text-5xl">
                Curated Collections
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-5">
            {CATEGORIES.map((category, i) => {
              const image = getCategoryImage(category.slug);

              return (
                <Reveal key={category.slug} delay={i * 80}>
                  <Link
                    href={`/catalog?category=${category.slug}`}
                    className="group relative block aspect-[3/4] overflow-hidden"
                  >
                    {image && (
                      <Image
                        src={image}
                        alt={category.title}
                        fill
                        sizes="(max-width: 768px) 50vw, 20vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                      <span className="text-[9px] uppercase tracking-[0.15em] text-white/60">
                        {category.count}
                      </span>

                      <h3 className="mt-1.5 text-sm font-semibold text-white sm:text-base lg:text-lg">
                        {category.title}
                      </h3>

                      <div className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-white sm:mt-3 sm:text-[11px]">
                        Explore
                        <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SPECIALTIES — DARK MARQUEE */}
      <SpecialtiesDarkSection />

      {/* PRODUCT SHOWCASE — CAROUSEL */}
      <section className="bg-[#faf9f7] py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-700 sm:text-[11px]">
                  Latest
                </span>

                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl md:text-5xl">
                  Popular Finishes
                </h2>

                <p className="mt-3 max-w-xl text-sm text-stone-600">
                  Compare materials, finishes, origins, and styles before you
                  decide.
                </p>
              </div>

              <Link
                href="/catalog"
                className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-stone-800 transition-colors hover:text-amber-700"
              >
                View Full Catalog
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mb-6 flex flex-wrap gap-2 sm:mb-8">
              {[
                { label: 'All Products', value: 'all' },
                { label: 'Flooring', value: 'flooring' },
                { label: 'Wall Coverings', value: 'wall-coverings' },
                { label: 'Ceilings', value: 'ceiling' },
                { label: 'Window Coverings', value: 'window-coverings' },
                { label: 'Doors', value: 'doors' },
              ].map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setActiveCategory(tab.value)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                    activeCategory === tab.value
                      ? 'bg-stone-900 text-white shadow-md'
                      : 'bg-white text-stone-600 hover:-translate-y-0.5 hover:bg-stone-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </Reveal>

          {featuredProducts.length > 0 ? (
            <ProductCarousel products={featuredProducts} />
          ) : (
            <div className="border border-stone-200 bg-stone-50 py-16 text-center">
              <p className="text-sm text-stone-600">
                No products found in this category.
              </p>

              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className="mt-4 bg-stone-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-amber-700"
              >
                View All Products
              </button>
            </div>
          )}
        </div>
      </section>

      {/* WHY FLOURISH */}
      <section className="border-y border-stone-800 bg-stone-950 py-16 text-white sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 max-w-2xl sm:mb-12">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-400 sm:text-[11px]">
                Why Flourish
              </span>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                More than materials.
                <br />A complete interior finish.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-0 border-t border-stone-800 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                n: '01',
                t: 'Premium Materials',
                d: 'Carefully selected materials sourced from established international manufacturers.',
              },
              {
                n: '02',
                t: 'Material Expertise',
                d: 'Guidance across flooring, walls, ceilings, windows, doors, and interior finishes.',
              },
              {
                n: '03',
                t: 'Professional Installation',
                d: 'Supply and installation handled together for a smoother project experience.',
              },
              {
                n: '04',
                t: 'After-Sales Support',
                d: 'Warranty coverage and dedicated support after installation.',
              },
            ].map((item, i) => (
              <Reveal key={item.n} delay={i * 120}>
                <div className="border-b border-stone-800 py-7 sm:border-r lg:border-b-0 lg:px-7 lg:first:pl-0 lg:last:border-r-0">
                  <span className="text-xs text-stone-500">{item.n}</span>

                  <h3 className="mt-6 text-lg font-semibold sm:text-xl">
                    {item.t}
                  </h3>

                  <p className="mt-3 pr-4 text-sm leading-6 text-stone-400 sm:pr-6">
                    {item.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="bg-white py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
            <Reveal>
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                <Image
                  src="/images/ceo-photo.svg"
                  alt="Omar Zulfiqar, Founder & Creative Director"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="max-w-xl">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-700 sm:text-[11px]">
                  Leadership
                </span>

                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl md:text-5xl">
                  A different perspective on interior materials.
                </h2>

                <div className="mt-7 space-y-5 text-sm leading-7 text-stone-600 sm:text-base">
                  <p>
                    For me, interior design has never been just about filling a
                    space. It is about how colors, textures, and light transform
                    the way we experience a place.
                  </p>

                  <p>
                    We founded Flourish Interiors to challenge the standard
                    approach to interior finishes. Every material and palette in
                    our collection is selected to encourage curiosity and make
                    more considered design choices possible.
                  </p>

                  <p>
                    We do not simply supply materials. We work with our clients
                    to understand the space, explore the right finishes, and
                    bring the final vision together.
                  </p>
                </div>

                <div className="mt-8 border-t border-stone-200 pt-5">
                  <div className="font-semibold text-stone-900">
                    Omar Zulfiqar
                  </div>

                  <div className="mt-1 text-xs uppercase tracking-[0.14em] text-stone-500">
                    Founder & Creative Director
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* RECENT TRANSFORMATIONS */}
      <section className="bg-[#faf9f7] py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 md:flex-row md:items-end">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-700 sm:text-[11px]">
                  Inspiration
                </span>

                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl md:text-5xl">
                  Recent Transformations
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-6 text-stone-600">
                  Explore materials and finishes through the textures,
                  patterns, and surfaces that define an interior.
                </p>
              </div>

              <Link
                href="/catalog"
                className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-stone-800 hover:text-amber-700"
              >
                Explore Materials
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {transformationProducts.map((product, index) => (
              <Reveal
                key={product.id}
                delay={index * 80}
                className={index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''}
              >
                <Link
                  href={`/catalog/${product.slug}`}
                  className={`group relative block overflow-hidden ${
                    index === 0
                      ? 'min-h-[320px] sm:min-h-[420px] lg:min-h-[500px]'
                      : 'min-h-[220px] sm:min-h-[245px]'
                  }`}
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes={
                      index === 0
                        ? '(max-width: 1024px) 100vw, 66vw'
                        : '(max-width: 1024px) 50vw, 33vw'
                    }
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/65">
                      {product.subCategory}
                    </span>

                    <h3
                      className={`mt-2 font-semibold text-white ${
                        index === 0
                          ? 'text-2xl sm:text-3xl'
                          : 'text-lg sm:text-xl'
                      }`}
                    >
                      {product.title}
                    </h3>

                    <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-white sm:mt-4">
                      View Material
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="bg-stone-950 py-16 text-white sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-12 max-w-2xl sm:mb-14">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-400 sm:text-[11px]">
                How We Work
              </span>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                From material selection to installation.
              </h2>

              <p className="mt-4 text-sm leading-6 text-stone-400">
                A straightforward process designed to make choosing and
                installing interior finishes easier.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 border-t border-stone-800 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: '01',
                title: 'Consultation',
                text: 'Tell us about your space, requirements, style, and approximate budget.',
              },
              {
                number: '02',
                title: 'Materials & Samples',
                text: 'Explore suitable materials and review samples before making a decision.',
              },
              {
                number: '03',
                title: 'Quotation',
                text: 'Receive a detailed quotation covering your selected materials and requirements.',
              },
              {
                number: '04',
                title: 'Installation',
                text: 'Our installation team handles the finishing process and final inspection.',
              },
            ].map((step, i) => (
              <Reveal key={step.number} delay={i * 120}>
                <div className="border-b border-stone-800 py-8 sm:border-r lg:border-b-0 lg:px-7 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0">
                  <span className="text-xs text-amber-400">{step.number}</span>

                  <h3 className="mt-7 text-lg font-semibold sm:text-xl">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-stone-400">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 text-center">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-700 sm:text-[11px]">
                Good to Know
              </span>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                Questions, answered.
              </h2>

              <p className="mt-4 text-sm text-stone-600">
                A few useful things to know before starting your project.
              </p>
            </div>
          </Reveal>

          <div className="space-y-2">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <Reveal key={faq.question} delay={index * 60}>
                  <div
                    className={`border transition-colors ${
                      isOpen
                        ? 'border-amber-300 bg-amber-50/40'
                        : 'border-stone-200 bg-stone-50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:gap-5 sm:px-5 sm:py-5"
                    >
                      <span className="flex items-start gap-3 text-sm font-semibold text-stone-900 sm:text-base">
                        <HelpCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-700" />
                        {faq.question}
                      </span>

                      <ChevronDown
                        className={`h-4 w-4 flex-shrink-0 text-stone-500 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <div
                      className="overflow-hidden transition-all duration-300"
                      style={{
                        maxHeight: isOpen ? '340px' : '0px',
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <div className="px-4 pb-4 pl-11 sm:px-5 sm:pb-5 sm:pl-12">
                        <p className="text-sm leading-6 text-stone-600">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[#faf9f7] py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 text-center sm:mb-12">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-700 sm:text-[11px]">
                Client Experiences
              </span>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl md:text-5xl">
                What our clients say.
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-stone-600">
                Feedback from homeowners and businesses who have worked with
                Flourish Interiors.
              </p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2">
                <BadgeCheck className="h-4 w-4 text-emerald-600" />
                <span className="text-xs font-semibold text-stone-700">
                  Verified Google Reviews
                </span>
              </div>
            </div>
          </Reveal>

          <div
            key={testimonialIndex}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            style={{ animation: 'fadeSlide 500ms cubic-bezier(.2,.7,.2,1) both' }}
          >
            {currentTestimonialGroup.map((testimonial, index) => (
              <article
                key={`${testimonial.name}-${index}`}
                className="flex min-h-[240px] flex-col justify-between border border-stone-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg sm:min-h-[270px] sm:p-6"
              >
                <div>
                  <div className="flex gap-1 text-amber-500">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>

                  <p className="mt-5 text-sm leading-6 text-stone-700">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                </div>

                <div className="mt-7 border-t border-stone-200 pt-4">
                  <div className="font-semibold text-stone-900">
                    {testimonial.name}
                  </div>

                  <div className="mt-1 text-xs text-stone-500">
                    {testimonial.meta}
                  </div>

                  {testimonial.reviewUrl && (
                    <a
                      href={testimonial.reviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1 text-[10px] font-semibold text-amber-700 hover:text-amber-900 hover:underline"
                    >
                      Read full review
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {testimonialGroups.length > 1 && (
            <div className="mt-10 flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={prevTestimonials}
                aria-label="Previous testimonials"
                className="flex h-10 w-10 items-center justify-center border border-stone-300 bg-white text-stone-700 transition-all duration-300 hover:-translate-x-0.5 hover:border-amber-400 hover:bg-stone-100"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2">
                {testimonialGroups.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setTestimonialIndex(index)}
                    aria-label={`Go to testimonial group ${index + 1}`}
                    className={`h-1.5 transition-all duration-300 ${
                      testimonialIndex === index
                        ? 'w-6 bg-amber-600'
                        : 'w-1.5 bg-stone-300 hover:bg-stone-400'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextTestimonials}
                aria-label="Next testimonials"
                className="flex h-10 w-10 items-center justify-center border border-stone-300 bg-white text-stone-700 transition-all duration-300 hover:translate-x-0.5 hover:border-amber-400 hover:bg-stone-100"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-amber-700 py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-100 sm:text-[11px]">
              Start Your Project
            </span>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
              Let&apos;s find the right finish for your space.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-amber-100 md:text-base">
              Browse our materials, request samples, or speak directly with our
              team about your project requirements.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/catalog"
                className="inline-flex w-full items-center justify-center bg-white px-7 py-3.5 text-sm font-semibold text-amber-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-stone-100 hover:shadow-xl sm:w-auto"
              >
                Browse Full Catalog
              </Link>

              <button
                type="button"
                onClick={() =>
                  openWhatsApp(
                    'Hi! I am interested in speaking to a consultant about my interior project.'
                  )
                }
                className="inline-flex w-full items-center justify-center gap-2 bg-stone-950 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-stone-900 hover:shadow-xl sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                Chat with Us
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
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
  Quote
} from 'lucide-react';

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
    description: 'Engineered oak, German HDF laminate, and rigid-core SPC flooring — surfaces that carry a decade of foot traffic without carrying a scratch.',
    ctaText: 'Explore Flooring Catalog',
    ctaLink: '/catalog?category=flooring',
    image: 'https://hallmarkfloors.com/wp-content/uploads/2018/11/Crestline-Solid-Stratton-Hickory-room.jpg',
  },
  {
    id: 'wall-panels',
    badge: 'Architectural Finishes',
    title: 'Texture & Elegance via',
    titleItalic: 'Decorative 3D Panels.',
    description: 'Acoustic wood slatted paneling, 3D accents, and luxury wall treatments that turn a plain wall into the first thing people notice.',
    ctaText: 'View Wall Coverings',
    ctaLink: '/catalog?category=wall-coverings',
    image: 'https://cdn.shopify.com/s/files/1/0285/0779/9624/files/decorative-wall-panels-blog-post-2-1.webp?v=1756980906',
  },
  {
    id: 'custom-interiors',
    badge: 'Complete Fit-Outs',
    title: 'Complete Solutions for',
    titleItalic: 'Residential & Commercial.',
    description: 'Motorized roller blinds, ceiling systems, and PVC folding doors — supplied, fitted, and finished by one team, start to finish.',
    ctaText: 'Request Consultation',
    ctaLink: 'https://wa.me/923299906666',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop',
  },
];

function AboutHero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % ABOUT_HERO_SLIDES.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + ABOUT_HERO_SLIDES.length) % ABOUT_HERO_SLIDES.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const activeSlide = ABOUT_HERO_SLIDES[currentIndex];

  return (
    <section className="relative w-full min-h-[85vh] bg-stone-950 text-stone-100 flex items-center justify-center overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
      {ABOUT_HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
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
            <div className="absolute inset-0 bg-stone-950/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/40" />
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/40 to-transparent" />
          </div>
        );
      })}

      <div className="max-w-7xl mx-auto relative z-20 w-full flex flex-col justify-between min-h-[60vh]">
        <div className="max-w-3xl my-auto pt-8">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-amber-300 uppercase tracking-widest mb-4 bg-amber-950/70 border border-amber-800/60 px-3.5 py-1.5 rounded-full backdrop-blur-md">
            <Compass className="w-3.5 h-3.5 text-amber-400" /> {activeSlide.badge}
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-white mb-6 font-serif leading-tight">
            {activeSlide.title}{' '}
            <span className="font-normal text-amber-200/90 italic">
              {activeSlide.titleItalic}
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-stone-300 max-w-2xl font-light leading-relaxed mb-8">
            {activeSlide.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={activeSlide.ctaLink}
              className="px-8 py-3.5 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg"
            >
              {activeSlide.ctaText}
            </Link>
            <Link
              href="#contact"
              className="px-8 py-3.5 bg-stone-900/80 hover:bg-stone-800 text-stone-200 border border-stone-700/80 font-medium rounded-xl text-xs uppercase tracking-wider backdrop-blur-md transition-colors"
            >
              Contact Designer
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-between pt-8 border-t border-stone-800/60">
          <div className="flex items-center gap-2">
            {ABOUT_HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'w-8 bg-amber-400' : 'w-2 bg-stone-700 hover:bg-stone-500'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              aria-label="Previous Slide"
              className="p-3 rounded-xl bg-stone-900/80 border border-stone-800 text-stone-300 hover:text-white hover:bg-amber-600 hover:border-amber-600 transition-all backdrop-blur-md"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next Slide"
              className="p-3 rounded-xl bg-stone-900/80 border border-stone-800 text-stone-300 hover:text-white hover:bg-amber-600 hover:border-amber-600 transition-all backdrop-blur-md"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  const benefits = [
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Imported materials from certified manufacturers across China, Germany, Turkey, Switzerland, and Korea.',
    },
    {
      icon: Zap,
      title: 'Fast Installation',
      description: 'Professional installation teams with years of experience ensuring timely project completion.',
    },
    {
      icon: Truck,
      title: 'Reliable Delivery',
      description: 'Quick and dependable delivery across Islamabad, Rawalpindi, and Taxila with careful handling and proper packaging for every project.',
    },
    {
      icon: ShieldCheck,
      title: 'Warranty & Support',
      description: 'Comprehensive warranty on all products with dedicated after-sales support and maintenance.',
    },
    {
      icon: Users,
      title: 'Expert Consultation',
      description: 'Experienced professionals providing design recommendations tailored to your space.',
    },
    {
      icon: CheckCircle2,
      title: 'Custom Solutions',
      description: 'Personalized interior solutions tailored to your specific architectural requirements and budget.',
    },
  ];

  const values = [
    {
      title: 'Quality First',
      description: 'We never compromise on quality, sourcing materials directly from trusted international manufacturers.',
    },
    {
      title: 'Customer Satisfaction',
      description: 'Your satisfaction is our priority. We provide seamless service from consultation to final handover.',
    },
    {
      title: 'Design Innovation',
      description: 'We stay updated with global design trends and continuous developments in surface technology.',
    },
    {
      title: 'Uncompromised Integrity',
      description: 'Clear communication and reliable project timelines across every build.',
    },
  ];

  const products = [
    { name: 'Flooring', desc: 'Solid wood, German HDF laminate, SPC rigid core, vinyl & specialty flooring', icon: Layers },
    { name: 'Wall Coverings', desc: 'Imported wallpapers, custom murals, decorative 3D panels & acoustic walls', icon: Sparkles },
    { name: 'Ceilings', desc: 'False ceiling systems, gypsum boards, dumpa acoustic tiles & POP finishes', icon: Grid },
    { name: 'Window Coverings', desc: 'Motorized roller blinds, wooden blinds, zebra blinds, custom curtains & drapes', icon: Eye },
    { name: 'Doors', desc: 'PVC folding doors, solid wooden doors, aluminum sliding doors & hardware', icon: DoorClosed },
  ];

  return (
    <main className="min-h-screen bg-stone-50 text-stone-800 font-sans antialiased">
      {/* Animated Hero Section */}
      <AboutHero />

      {/* Mission & Vision */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-medium uppercase text-amber-700 tracking-widest block mb-2">
                Our Purpose
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-light text-stone-900 mb-6">
                Our Mission & Vision
              </h2>
              <p className="text-stone-600 mb-4 leading-relaxed">
                Flourish Interiors exists for one reason: spaces should feel as good as they look. We deal in solid hardwood flooring, German-engineered HDF laminate, rigid-core SPC vinyl, and architectural wall paneling — sourced directly from certified manufacturers across Germany, Turkey, Switzerland, Korea, and China, not resold through layers of middlemen. That means better pricing, verified quality, and surfaces built to hold up under real life, not just showroom lighting.
              </p>
              <p className="text-stone-600 mb-4 leading-relaxed">
                From concept to final handover, we manage the entire journey ourselves — design consultation, material selection, procurement, and precision installation — for architects, developers, homeowners, and businesses across Islamabad, Rawalpindi, and Taxila. We don't outsource the parts that matter: every project gets a crew that has laid this exact material before, because a floor, a wall, or a ceiling is only as good as the hands that install it.
              </p>
              <p className="text-stone-600 leading-relaxed">
                Our vision reaches beyond any single project. We're building the name people call first — the supplier architects trust to match the sample, the timeline they can plan around, and the finish that still looks right five years after the crew has packed up and gone home.
              </p>
            </div>
            <div className="bg-amber-50/60 rounded-2xl p-10 border border-amber-200/80 flex items-center justify-center text-center">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-amber-700" />
                </div>
                <h3 className="font-serif text-xl text-stone-900 mb-2">Uncompromising Quality</h3>
                <p className="text-sm text-stone-600 max-w-xs mx-auto">
                  Hand-selected materials imported from certified international suppliers.
                </p>
              </div>
            </div>
                
          </div>
        </div>
      </section>

      <section className="bg-amber-50/60 border-y border-amber-100 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-medium uppercase text-amber-700 tracking-widest block mb-2">
              Service Area
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-stone-900 mb-4">
              Serving Islamabad, Rawalpindi & Taxila
            </h2>
            <p className="text-stone-600 leading-relaxed text-base md:text-lg">
              We provide premium interior materials, design guidance, and professional installation services across Pakistan, with a strong local focus on Islamabad, Rawalpindi, and Taxila for homes, offices, builders, and commercial projects. Chat with our team today to discuss your flooring, wall coverings, ceiling, or window treatment requirements in your area.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-stone-100/50 border-y border-stone-200 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-medium uppercase text-amber-700 tracking-widest block mb-2">
              The Flourish Difference
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-stone-900 mb-3">
              Why Choose Flourish Interiors
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Global materials. Local mastery. Trusted by homeowners, architects, and businesses across Pakistan, with strong local expertise in Islamabad, Rawalpindi, and Taxila.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 border border-stone-200 hover:border-amber-400 transition-colors shadow-sm"
                >
                  <Icon className="w-10 h-10 text-amber-600 mb-3" />
                  <h3 className="font-serif text-lg text-stone-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Products & Services */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-medium uppercase text-amber-700 tracking-widest block mb-2">
              Comprehensive Portfolio
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-stone-900 mb-3">
              Our Material Range
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Floors, walls, ceilings, windows, doors — one supplier, one standard, zero compromises.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => {
              const ProductIcon = product.icon;
              return (
                <div key={index} className="bg-stone-50 rounded-2xl p-6 border border-stone-200">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center mb-4">
                    <ProductIcon className="w-6 h-6 text-amber-700" />
                  </div>
                  <h3 className="font-serif text-xl text-stone-900 mb-2">{product.name}</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">{product.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 px-8 py-3 bg-stone-900 hover:bg-stone-800 text-white font-medium rounded-lg transition-colors text-sm"
            >
              Explore Our Catalog
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-stone-900 text-stone-100 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-serif font-light text-white mb-3">
              Our Core Values
            </h2>
            <p className="text-stone-300 max-w-xl mx-auto">
              The principles that guide every project and customer interaction
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="flex gap-4 p-6 bg-stone-800/50 rounded-xl border border-stone-800">
                <CheckCircle2 className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-xl text-white mb-2">{value.title}</h3>
                  <p className="text-stone-300 text-sm leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership - CEO */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-medium uppercase text-amber-700 tracking-widest block mb-2">
              Leadership
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-stone-900 mb-3">
              Meet Our CEO
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              The vision behind Flourish Interiors, and the standard every project is held to.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-10 md:gap-14 items-center bg-stone-50 rounded-3xl border border-stone-200 p-8 md:p-12">
            {/* Photo — placeholder for now, swap in the real photo when ready */}
            <div className="md:col-span-2 flex justify-center">
              <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-2xl bg-stone-100 border-2 border-dashed border-stone-300 flex flex-col items-center justify-center text-stone-400">
                {/*
                  TODO: Replace this placeholder with the CEO's photo, e.g.:
                  <Image src="/images/ceo-photo.jpg" alt="[CEO Name], CEO of Flourish Interiors" fill className="object-cover rounded-2xl" />
                */}
                <UserCircle2 className="w-16 h-16 mb-2" strokeWidth={1.25} />
                <span className="text-xs uppercase tracking-wider">Photo Coming Soon</span>
              </div>
            </div>

            {/* Bio */}
            <div className="md:col-span-3">
              <Quote className="w-8 h-8 text-amber-400 mb-3" />
              <p className="text-stone-700 text-lg sm:text-xl font-serif italic leading-relaxed mb-6">
                "Every surface we install carries our name. That's why we treat every project — big or small — like it's the only one that matters."
              </p>
              <h3 className="font-serif text-2xl text-stone-900 mb-1">Omar Zulfiqar</h3>
              <p className="text-amber-700 text-sm uppercase tracking-wider font-medium mb-4">
                Founder & CEO
              </p>
              <p className="text-stone-600 leading-relaxed">
                Omar Zulfiqar founded Flourish Interiors on a simple belief: the surfaces of a space shape how it feels to live and work in it. With years of hands-on experience across the interior materials industry, he built direct relationships with certified manufacturers across Germany, Turkey, Switzerland, Korea, and China — cutting out the middlemen and putting quality control back in Flourish's hands. Today, that same standard sits behind every plank, panel, and finish the company delivers.
              </p>

              <div className="mt-6 p-6 bg-amber-50/40 rounded-xl border border-amber-100">
                <h4 className="font-serif text-xl text-stone-900 mb-2">A Message from Our Founder & Creative Director</h4>
                <p className="text-stone-700 leading-relaxed">
                  For me, interior design has never been just about filling a space — it is about how colors, textures, and light transform the way we feel at home. I left the conventional corporate path to follow a singular passion: pushing the boundaries of traditional surface finishing and interior materials.
                </p>
                <p className="text-stone-700 leading-relaxed mt-3">
                  We founded this space to challenge the standard approach to home furnishing. Every material, tile, and palette in our collection is handpicked to encourage curiosity and spark bold choices. We don’t just supply materials; we partner with you to reimagine what your space can become. Welcome to a new perspective on design.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Expertise */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-stone-100/70 rounded-2xl p-10 border border-stone-200 text-center flex items-center justify-center">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-amber-700" />
                </div>
                <h3 className="font-serif text-xl text-stone-900 mb-2">Dedicated Craftsmen</h3>
                <p className="text-sm text-stone-600 max-w-xs mx-auto">
                  Skilled installation crews trained for specialized wall and floor finishes.
                </p>
              </div>
            </div>

            <div>
              <span className="text-xs font-medium uppercase text-amber-700 tracking-widest block mb-2">
                Proven Track Record
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-light text-stone-900 mb-6">
                Experience & Expertise
              </h2>
              <p className="text-stone-600 mb-6 leading-relaxed">
                Our team brings extensive expertise in the interior design and surface material industry. We work directly with leading international brands to supply top-tier interior products.
              </p>
              <ul className="space-y-3">
                {[
                  'Direct procurement from premium international manufacturers',
                  'Certified installation technicians for seamless finish',
                  'Free design consultation and site assessments',
                  'Dedicated customer support and ongoing service'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-stone-700 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-gradient-to-r from-stone-900 to-stone-800 text-stone-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-light text-white mb-4">
            Ready to Transform Your Space?
          </h2>
          <p className="text-stone-300 text-lg mb-8 max-w-2xl mx-auto">
            One conversation is all it takes to start. Reach out today for a free consultation and a quote built around your space, not a template.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/923299906666"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition-colors"
            >
              WhatsApp Us
            </a>
            <a
              href="mailto:Flourish.interiors.pk@gmail.com"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-white font-medium rounded-lg transition-colors"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
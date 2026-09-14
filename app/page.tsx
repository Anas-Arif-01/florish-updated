'use client';

import React, { useState } from 'react';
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
  ShieldCheck, 
  Truck,
  Filter,
  Award,
  Zap,
  Star,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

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

const CATEGORIES = [
  {
    title: 'Flooring',
    slug: 'flooring',
    desc: 'Solid Wood, German HDF Laminate, SPC Rigid Core, Vinyl & Specialty Flooring',
    icon: Layers,
    count: '10+ Types'
  },
  {
    title: 'Wall Coverings',
    slug: 'wall-coverings',
    desc: 'Imported Wallpapers, Custom Murals, Decorative 3D Panels & Architectural Wall Treatments',
    icon: Sparkles,
    count: '5+ Categories'
  },
  {
    title: 'Ceilings',
    slug: 'ceiling',
    desc: 'False Ceiling Systems, Gypsum Boards, Damper Acoustic Tiles & POP Finishes',
    icon: Grid,
    count: '4+ Styles'
  },
  {
    title: 'Window Coverings',
    slug: 'window-coverings',
    desc: 'Motorized Roller Blinds, Wooden Blinds, Zebra Blinds, Custom Curtains & Drapes',
    icon: Eye,
    count: '9+ Types'
  },
  {
    title: 'Doors',
    slug: 'doors',
    desc: 'PVC Folding Doors, Solid Wooden Doors, Aluminium Sliding Doors & Premium Hardware',
    icon: DoorClosed,
    count: '3+ Materials'
  },
];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const filteredProducts = activeCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);
  const featuredProducts = filteredProducts.slice(0, 8);
  const testimonialGroups = [] as typeof TESTIMONIALS[];

  for (let i = 0; i < TESTIMONIALS.length; i += 4) {
    testimonialGroups.push(TESTIMONIALS.slice(i, i + 4));
  }

  const currentTestimonialGroup = testimonialGroups[testimonialIndex] ?? testimonialGroups[0];

  const nextTestimonials = () => {
    setTestimonialIndex((current) => (current + 1) % testimonialGroups.length);
  };

  const prevTestimonials = () => {
    setTestimonialIndex((current) => (current - 1 + testimonialGroups.length) % testimonialGroups.length);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans antialiased">
      
      {/* --- HERO SECTION WITH CAROUSEL --- */}
      <MaterialHero />

      {/* --- WHY CHOOSE FLOURISH SECTION (DARK VARIANT) --- */}
      <section className="bg-stone-900 text-stone-100 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-light text-white mb-3">
              Why Choose Flourish Interiors
            </h2>
            <p className="text-stone-300 max-w-2xl mx-auto">
              Trusted by homeowners and businesses across Pakistan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-stone-800/60 rounded-xl p-6 border border-stone-700 transition-colors">
              <Award className="w-10 h-10 text-amber-400 mb-3" />
              <h3 className="font-serif text-lg text-white mb-2">Premium Quality</h3>
              <p className="text-sm text-stone-300">Imported materials from certified manufacturers across China, Germany, Turkey, Switzerland, and Korea</p>
            </div>

            <div className="bg-stone-800/60 rounded-xl p-6 border border-stone-700 transition-colors">
              <Zap className="w-10 h-10 text-amber-400 mb-3" />
              <h3 className="font-serif text-lg text-white mb-2">Fast Installation</h3>
              <p className="text-sm text-stone-300">Professional installation teams with years of experience. Completed projects with guaranteed quality</p>
            </div>

            <div className="bg-stone-800/60 rounded-xl p-6 border border-stone-700 transition-colors">
              <Truck className="w-10 h-10 text-amber-400 mb-3" />
              <h3 className="font-serif text-lg text-white mb-2">Reliable Delivery</h3>
              <p className="text-sm text-stone-300">Quick and dependable nationwide delivery with careful handling and proper packaging</p>
            </div>

            <div className="bg-stone-800/60 rounded-xl p-6 border border-stone-700 transition-colors">
              <ShieldCheck className="w-10 h-10 text-amber-400 mb-3" />
              <h3 className="font-serif text-lg text-white mb-2">Warranty & Support</h3>
              <p className="text-sm text-stone-300">Comprehensive warranty on all products with dedicated after-sales support and maintenance</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CEO MESSAGE SECTION (moved above products) --- */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-xs font-medium uppercase text-amber-700 tracking-widest block mb-2">Leadership</span>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-stone-900 mb-3">A Message from Our Founder & Creative Director</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center bg-stone-50 rounded-2xl p-6 md:p-10 border border-stone-200">
            <div className="w-full h-64 md:h-80 rounded-2xl bg-stone-100 flex items-center justify-center overflow-hidden">
              {/* Replace with actual image at public/images/ceo-photo.svg when available */}
              <Image src="/images/ceo-photo.svg" alt="Founder & Creative Director" width={640} height={480} className="object-cover w-full h-full rounded-2xl" />
            </div>

            <div>
              <p className="text-stone-700 leading-relaxed text-lg">
                For me, interior design has never been just about filling a space it is about how colors, textures, and light transform the way we feel at home. I left the conventional corporate path to follow a singular passion: pushing the boundaries of traditional surface finishing and interior materials.
              </p>
              <p className="text-stone-700 leading-relaxed text-lg mt-4">
                We founded this space to challenge the standard approach to home furnishing. Every material, tile, and palette in our collection is handpicked to encourage curiosity and spark bold choices. We don’t just supply materials; we partner with you to reimagine what your space can become. Welcome to a new perspective on design.
              </p>
              <div className="mt-6 text-right">
                <span className="font-serif text-sm text-stone-900">— Omar Zulfiqar</span>
                <div className="text-xs text-stone-500">Founder & Creative Director</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- MATERIAL CATEGORIES SECTION --- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <span className="text-xs font-medium uppercase text-amber-700 tracking-widest block mb-2">
            Our Collections
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-stone-900 mb-4">
            Explore Material Categories
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Complete interior solutions for every room, style, and budget. From flooring to doors, we have everything you need.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((cat, idx) => {
            const IconComponent = cat.icon;
            return (
              <Link
                key={cat.slug}
                href={`/catalog?category=${cat.slug}`}
                className="group relative bg-white rounded-2xl border border-stone-200 p-8 hover:border-amber-500 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center group-hover:bg-amber-100 transition-colors">
                    <IconComponent className="w-7 h-7 text-amber-700" />
                  </div>
                  <span className="text-xs font-medium uppercase tracking-wider text-stone-600 bg-stone-100 px-3 py-1 rounded-full border border-stone-200">
                    {cat.count}
                  </span>
                </div>

                <h3 className="text-2xl font-serif text-stone-900 group-hover:text-amber-700 transition-colors mb-3">
                  {cat.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed mb-6">
                  {cat.desc}
                </p>

                <div className="pt-6 border-t border-stone-100 flex items-center justify-between text-sm font-medium text-amber-700 group-hover:text-amber-800">
                  <span>Explore Collection</span>
                  <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link 
            href="/catalog" 
            className="inline-flex items-center gap-2 px-8 py-3 bg-stone-900 hover:bg-stone-800 text-white font-medium rounded-lg transition-colors"
          >
            View All Products
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* --- FEATURED PRODUCTS SECTION --- */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 pb-6 border-b border-stone-200 gap-4">
            <div>
              <span className="text-xs font-medium uppercase text-amber-700 tracking-widest block mb-2">
                <Filter className="w-3.5 h-3.5 inline-block mr-1" /> Curated Selection
              </span>
              <h2 className="text-3xl font-serif font-light text-stone-900">Popular Finishes</h2>
              <p className="text-stone-600 text-sm mt-2">Browse our most requested interior materials and finishes</p>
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
                      ? 'bg-stone-900 text-white shadow-md'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-10">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/catalog/${product.slug}`}
                className="group bg-stone-50 rounded-2xl border border-stone-200 overflow-hidden hover:shadow-xl hover:border-amber-300 transition-all duration-300"
              >
                <div className="relative h-56 w-full overflow-hidden bg-stone-200">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/95 backdrop-blur-sm text-stone-800 text-[10px] uppercase font-semibold px-3 py-1 rounded-md border border-stone-200 shadow-sm">
                      {product.subCategory}
                    </span>
                  </div>
                </div>

                <div className="p-5">
                  <h4 className="font-serif text-base text-stone-900 group-hover:text-amber-700 transition-colors line-clamp-2 mb-2">
                    {product.title}
                  </h4>
                  <p className="text-stone-600 text-xs line-clamp-2 mb-4">
                    {product.description}
                  </p>

                  {/* Key Specs */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {product.specs.origin && (
                      <span className="text-[10px] text-stone-600 bg-white px-2 py-0.5 rounded border border-stone-200">
                        {product.specs.origin}
                      </span>
                    )}
                    {product.specs.material && (
                      <span className="text-[10px] text-stone-600 bg-white px-2 py-0.5 rounded border border-stone-200">
                        {product.specs.material}
                      </span>
                    )}
                  </div>

                  <div className="pt-3 border-t border-stone-200 flex items-center justify-between">
                    <span className="text-xs font-medium text-stone-600">View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-amber-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-stone-600 mb-4">No products found in this category</p>
              <button
                onClick={() => setActiveCategory('all')}
                className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors text-sm font-medium"
              >
                View All Products
              </button>
            </div>
          )}
        </div>
      </section>

      {/* --- HOW IT WORKS SECTION --- */}
      <section className="bg-stone-900 text-stone-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-light text-white mb-3">
              How We Work
            </h2>
            <p className="text-stone-300">
              Simple and transparent process for your interior project
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-amber-600 flex items-center justify-center mx-auto mb-4 text-xl font-bold text-white">
                1
              </div>
              <h3 className="font-serif text-lg text-white mb-2">Consultation</h3>
              <p className="text-stone-300 text-sm">
                Get in touch with our team to discuss your project requirements and budget
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-amber-600 flex items-center justify-center mx-auto mb-4 text-xl font-bold text-white">
                2
              </div>
              <h3 className="font-serif text-lg text-white mb-2">Design & Samples</h3>
              <p className="text-stone-300 text-sm">
                Review product samples and get design recommendations from our experts
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-amber-600 flex items-center justify-center mx-auto mb-4 text-xl font-bold text-white">
                3
              </div>
              <h3 className="font-serif text-lg text-white mb-2">Quotation</h3>
              <p className="text-stone-300 text-sm">
                Receive a detailed quotation with timeline and warranty information
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-amber-600 flex items-center justify-center mx-auto mb-4 text-xl font-bold text-white">
                4
              </div>
              <h3 className="font-serif text-lg text-white mb-2">Installation</h3>
              <p className="text-stone-300 text-sm">
                Professional installation and final inspection with full warranty coverage
              </p>
            </div>
          </div>
        </div>
      </section>

      

      {/* --- CUSTOMER TESTIMONIALS SECTION --- */}
      <section className="bg-stone-100/70 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-medium uppercase text-amber-700 tracking-widest block mb-2">
              Happy Customers
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-stone-900 mb-3">
              What Our Clients Say
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Real testimonials from homeowners and businesses who trusted Flourish Interiors with their spaces.
            </p>
          </div>

          <div className="relative">
            <div className="mb-6 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={prevTestimonials}
                aria-label="Previous testimonials"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 shadow-sm transition hover:border-amber-300 hover:text-amber-700"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextTestimonials}
                aria-label="Next testimonials"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 shadow-sm transition hover:border-amber-300 hover:text-amber-700"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {currentTestimonialGroup.map((review) => (
                <article
                  key={review.name}
                  className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg"
                >
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 via-orange-300 to-rose-300 text-sm font-bold text-white shadow-sm">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-stone-900">{review.name}</h3>
                        <p className="text-xs text-stone-500">{review.meta}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4 flex items-center gap-1">
                    {[...Array(review.rating)].map((_, index) => (
                      <Star key={`${review.name}-star-${index}`} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <p className="flex-1 text-sm leading-7 text-stone-700">
                    “{review.content}”
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="bg-gradient-to-r from-stone-900 to-stone-800 text-stone-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-light text-white mb-4">
            Ready to Transform Your Space?
          </h2>
          <p className="text-stone-300 text-lg mb-8 max-w-2xl mx-auto">
            Contact our team today for a free consultation and personalized quote for your interior project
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
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-white font-medium rounded-lg transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

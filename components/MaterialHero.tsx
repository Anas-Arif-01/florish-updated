'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Compass } from 'lucide-react';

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

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'living-room',
    badge: 'Luxury Living Interiors',
    title: 'Elevate Your Space with',
    titleItalic: 'Bespoke Furniture.',
    description:
      'Discover handcrafted lounge seating, solid wood accents, and warm architectural textures designed for modern living.',
    ctaText: 'Explore Living Collection',
    ctaLink: '#products',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop',
  },
  {
    id: 'dining-decor',
    badge: 'Modern Architectural Finishes',
    title: 'Crafted Elegance for',
    titleItalic: 'Contemporary Spaces.',
    description:
      'Transform every corner with curated interior arrangements, premium solid hardwood, and subtle decorative elements.',
    ctaText: 'View Furniture Catalog',
    ctaLink: '#products',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2000&auto=format&fit=crop',
  },
  {
    id: 'warm-lounging',
    badge: 'Minimalist Interior Aesthetics',
    title: 'Harmonious Design for',
    titleItalic: 'Sophisticated Living.',
    description:
      'Uncompromising quality meets functional comfort. Explore warm oak finishes, textured drapes, and statement pieces.',
    ctaText: 'Request Consultation',
    ctaLink: '#contact',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop',
  },
];

export default function CleanHero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section className="relative w-full min-h-[85vh] bg-stone-950 text-stone-100 flex items-center justify-center overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
      {/* Background Carousel Images (Interior Furniture Focused) */}
      {HERO_SLIDES.map((slide, idx) => {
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
            {/* Dark Aesthetic Gradients for Readability */}
            <div className="absolute inset-0 bg-stone-950/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/40" />
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/40 to-transparent" />
          </div>
        );
      })}

      {/* Main Hero Content */}
      <div className="max-w-7xl mx-auto relative z-20 w-full flex flex-col justify-between min-h-[60vh]">
        <div className="max-w-3xl my-auto pt-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 text-xs font-medium text-amber-300 uppercase tracking-widest mb-4 bg-amber-950/70 border border-amber-800/60 px-3.5 py-1.5 rounded-full backdrop-blur-md">
            <Compass className="w-3.5 h-3.5 text-amber-400" /> {activeSlide.badge}
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-white mb-6 font-serif leading-tight">
            {activeSlide.title} <br />
            <span className="font-normal text-amber-200/90 italic">
              {activeSlide.titleItalic}
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-stone-300 max-w-2xl font-light leading-relaxed mb-8">
            {activeSlide.description}
          </p>

          {/* Call to Actions */}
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

        {/* Navigation & Controls */}
        <div className="flex items-center justify-between pt-8 border-t border-stone-800/60">
          {/* Slide Indicators */}
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((_, idx) => (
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

          {/* Manual Arrows */}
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
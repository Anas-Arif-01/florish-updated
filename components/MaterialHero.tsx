'use client';

import React, { useState } from 'react';
import { Layers, ShieldCheck, Ruler, ArrowRight, MessageSquare, Compass } from 'lucide-react';

interface MaterialSpec {
  id: string;
  name: string;
  category: string;
  origin: string;
  thickness: string;
  density: string;
  rating: string;
  description: string;
}

const FEATURED_MATERIALS: MaterialSpec[] = [
  {
    id: 'solid-okan',
    name: 'Okan Solid Hardwood',
    category: 'Solid Wood Floor',
    origin: 'West Africa',
    thickness: '18mm',
    density: '950 kg/m³',
    rating: 'Class 34 (Extreme Duty)',
    description: 'Ultra-dense natural hardwood featuring rich reddish-brown tones with interlocked grain patterns. Highly resistant to impact and heavy foot traffic.'
  },
  {
    id: 'german-laminate',
    name: '12mm German HDF Laminate',
    category: 'Laminate Floor',
    origin: 'Germany',
    thickness: '12mm',
    density: '880 kg/m³',
    rating: 'AC5 / Commercial Grade',
    description: 'Precision-engineered high density fiberboard featuring EIR surface embossing, wax-sealed v-grooves, and superior edge moisture protection.'
  },
  {
    id: 'spc-stone-polymer',
    name: 'SPC Rigid Core Polymer',
    category: 'SPC Flooring',
    origin: 'Imported',
    thickness: '6.5mm (incl. IXPE)',
    density: '2000 kg/m³',
    rating: '100% Waterproof',
    description: 'Limestone composite rigid core integrated with 1.5mm acoustic IXPE underlayment. Ideal for wet areas and high-moisture interior zones.'
  }
];

export default function MaterialHero() {
  const [activeMaterial, setActiveMaterial] = useState<MaterialSpec>(FEATURED_MATERIALS[0]);

  const whatsappMsg = `Hi Flourish Interiors, I am reviewing the *${activeMaterial.name}* (${activeMaterial.category}) architectural specifications. Please share current rates and physical sample availability.`;
  const whatsappUrl = `https://wa.me/923000000000?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <section className="relative bg-[#0B0F12] border-b border-slate-800 text-slate-100 py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Structural Architectural Grid Background */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#2DD4BF_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-center gap-2 text-xs font-mono text-teal-400 uppercase tracking-widest mb-4">
          <Compass className="w-4 h-4 text-amber-400" /> Architectural Material Studio &amp; Finishes
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-50 mb-6 font-serif">
          Structural Materials <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-teal-300">
            Engineered for Longevity.
          </span>
        </h1>

        {/* Material Selection Swatch Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          {FEATURED_MATERIALS.map((mat) => {
            const isSelected = activeMaterial.id === mat.id;
            return (
              <button
                key={mat.id}
                onClick={() => setActiveMaterial(mat)}
                className={`px-4 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all border ${
                  isSelected
                    ? 'bg-amber-400/10 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(212,175,55,0.15)]'
                    : 'bg-[#161C22] border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {mat.name}
              </button>
            );
          })}
        </div>

        {/* Active Material Spec Sheet Box */}
        <div className="bg-[#161C22] border border-slate-800 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Left: Spec Information */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <span className="inline-block px-3 py-1 bg-teal-950 border border-teal-800 text-teal-300 text-[10px] font-mono uppercase tracking-widest rounded-md mb-2">
                  {activeMaterial.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 font-serif">
                  {activeMaterial.name}
                </h2>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  {activeMaterial.description}
                </p>
              </div>

              {/* Technical Specifications Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800/80 font-mono">
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase">Origin</span>
                  <span className="text-xs text-slate-200 font-semibold">{activeMaterial.origin}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase">Thickness</span>
                  <span className="text-xs text-slate-200 font-semibold">{activeMaterial.thickness}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase">Density</span>
                  <span className="text-xs text-slate-200 font-semibold">{activeMaterial.density}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase">Rating</span>
                  <span className="text-xs text-teal-400 font-semibold">{activeMaterial.rating}</span>
                </div>
              </div>
            </div>

            {/* Right: Direct Actions */}
            <div className="flex flex-col gap-3 justify-center bg-[#0B0F12] p-5 rounded-xl border border-slate-800/80">
              <span className="text-xs text-slate-400 font-mono flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-400" /> Verified Commercial Grade
              </span>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md"
              >
                <MessageSquare className="w-4 h-4" /> Request Material Sample
              </a>

              <a
                href="/quote"
                className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold py-3 px-4 rounded-xl text-xs transition-colors"
              >
                <Ruler className="w-4 h-4 text-teal-400" /> Calculate Room Coverage
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
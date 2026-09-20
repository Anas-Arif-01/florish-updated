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
   THEME — "Pastel Dreamland"

   Client palette (Coolors):
     #CDB4DB lavender · #FFC8DD blush · #FFAFCC candy
     #BDE0FE baby blue · #A2D2FF sky

   Every pastel is used exactly as supplied. Because all five are
   light, text/hover states use tonal shades of the same hues
   (deep plum ink, deep rose, deep lavender) so contrast stays AA.

   Everything lives in this one block. To reuse it site-wide, move
   it into globals.css and put the `fl-root` class on <body>.
========================================================= */

const THEME_CSS = `
/* ---------- tokens ---------- */
.fl-root{
  --fl-lavender:#CDB4DB;--fl-blush:#FFC8DD;--fl-candy:#FFAFCC;--fl-baby:#BDE0FE;--fl-sky:#A2D2FF;
  --fl-ink:#3B2A4F;--fl-ink-soft:#5B4A6E;--fl-ink-muted:#75668A;
  --fl-rose:#A63D77;--fl-star:#D94F8C;--fl-lavender-deep:#9D7FB5;--fl-plum:#2E1F42;
  --fl-bg:#FFF8FB;--fl-white:#FFFFFF;--fl-tint-blush:#FFF0F6;--fl-tint-baby:#EAF4FF;--fl-tint-lav:#F4ECF8;--fl-border:#EBD9F1;
  --fl-shadow-soft:0 14px 34px -16px rgba(157,127,181,.5);
  --fl-shadow-pink:0 22px 46px -18px rgba(255,110,165,.5);
  --fl-font-display:var(--font-display,ui-serif,Georgia,Cambria,"Times New Roman",serif);
  background:var(--fl-bg);color:var(--fl-ink);
}
.fl-root ::selection{background:var(--fl-blush);color:var(--fl-ink)}
.fl-root :focus-visible{outline:2px solid var(--fl-lavender-deep);outline-offset:3px}

/* ---------- text ---------- */
.fl-ink{color:var(--fl-ink)}
.fl-body{color:var(--fl-ink-soft)}
.fl-muted{color:var(--fl-ink-muted)}
.fl-rose{color:var(--fl-rose)}
.fl-lav{color:var(--fl-lavender-deep)}
.fl-on-plum{color:#E6D9F0}
.fl-display{font-family:var(--fl-font-display)}
.fl-accent{font-family:var(--fl-font-display);font-style:italic;font-weight:500;padding-right:.08em;
  background:linear-gradient(90deg,#C2467F,#8B5FB0);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
.fl-accent-light{font-family:var(--fl-font-display);font-style:italic;font-weight:500;padding-right:.08em;
  background:linear-gradient(90deg,var(--fl-blush),var(--fl-baby));-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
.fl-stat{display:inline-block;font-weight:600;letter-spacing:-.01em;
  background:linear-gradient(90deg,#C2467F,#8B5FB0);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}

/* ---------- section surfaces (solid tints of the palette) ---------- */
.fl-bg-soft{background:var(--fl-bg)}
.fl-bg-white{background:var(--fl-white)}
.fl-bg-baby{background:var(--fl-tint-baby)}
.fl-bg-lav{background:var(--fl-tint-lav)}
.fl-bg-plum{background:
  radial-gradient(55% 45% at 10% 0%,rgba(205,180,219,.30),transparent 62%),
  radial-gradient(45% 40% at 95% 100%,rgba(162,210,255,.22),transparent 62%),
  var(--fl-plum)}
.fl-bg-cta{background:linear-gradient(115deg,#FFC8DD 0%,#FFAFCC 32%,#CDB4DB 68%,#A2D2FF 100%)}

/* ---------- floor textures (plank + parquet), fade out at section edges ---------- */
.fl-tex{position:relative;isolation:isolate}
.fl-tex::before{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;background-repeat:repeat;opacity:.9;
  -webkit-mask-image:linear-gradient(to bottom,transparent 0%,#000 18%,#000 82%,transparent 100%);
  mask-image:linear-gradient(to bottom,transparent 0%,#000 18%,#000 82%,transparent 100%)}
.fl-tex-plank::before{background-size:300px 120px;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='80' viewBox='0 0 200 80' fill='none' stroke='%23CDB4DB' stroke-opacity='.45'%3E%3Cpath d='M0 .5H200M0 20.5H200M0 40.5H200M0 60.5H200'/%3E%3Cpath d='M.5 0V20M70.5 20V40M140.5 40V60M35.5 60V80'/%3E%3Cpath stroke-opacity='.22' d='M10 10q30-5 60 0t60 0M90 30q25 4 50 0t50 0M20 50q28-5 56 0t56 0M120 70q25 4 50 0'/%3E%3C/svg%3E")}
.fl-tex-plank-light::before{background-size:300px 120px;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='80' viewBox='0 0 200 80' fill='none' stroke='%23FFFFFF' stroke-opacity='.09'%3E%3Cpath d='M0 .5H200M0 20.5H200M0 40.5H200M0 60.5H200'/%3E%3Cpath d='M.5 0V20M70.5 20V40M140.5 40V60M35.5 60V80'/%3E%3Cpath stroke-opacity='.05' d='M10 10q30-5 60 0t60 0M90 30q25 4 50 0t50 0M20 50q28-5 56 0t56 0M120 70q25 4 50 0'/%3E%3C/svg%3E")}
.fl-tex-parquet::before{background-size:64px 64px;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40' fill='none' stroke='%239D7FB5' stroke-opacity='.22'%3E%3Cpath d='M.5 0V40M20.5 0V40M0 .5H40M0 20.5H40'/%3E%3Cpath d='M0 10.5H20M30.5 0V20M10.5 20V40M20 30.5H40'/%3E%3C/svg%3E")}

/* ---------- ambient shapes ---------- */
.fl-blob{position:absolute;border-radius:50%;pointer-events:none;
  transform:translate3d(calc(var(--mx,0) * var(--d,24px)),calc(var(--my,0) * var(--d,24px)),0);
  transition:transform .7s cubic-bezier(.2,.7,.2,1)}
.fl-blob-pink{background:radial-gradient(circle,rgba(255,175,204,.55),transparent 65%)}
.fl-blob-blue{background:radial-gradient(circle,rgba(162,210,255,.55),transparent 65%)}
.fl-blob-lav{background:radial-gradient(circle,rgba(205,180,219,.6),transparent 65%)}
.fl-blob-white{background:radial-gradient(circle,rgba(255,255,255,.6),transparent 65%)}
@keyframes fl-float{0%,100%{transform:translate3d(0,0,0) rotate(0deg)}50%{transform:translate3d(0,-16px,0) rotate(8deg)}}
@keyframes fl-twinkle{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:.95;transform:scale(1.1)}}
.fl-float{animation:fl-float 9s ease-in-out infinite}
.fl-twinkle{animation:fl-twinkle 3.6s ease-in-out infinite}

/* ---------- eyebrow pill ---------- */
.fl-eyebrow{display:inline-flex;align-items:center;gap:.5rem;padding:.4rem .95rem .4rem .8rem;border-radius:999px;
  font-size:.8125rem;font-weight:600;letter-spacing:.02em;color:var(--fl-rose);
  background:rgba(255,200,221,.45);border:1px solid rgba(255,175,204,.6)}
.fl-eyebrow::before{content:'';height:.4rem;width:.4rem;border-radius:50%;background:var(--fl-star);box-shadow:0 0 0 3px rgba(255,175,204,.4)}
.fl-eyebrow-dark{color:#FFD9E8;background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.22)}
.fl-eyebrow-on-color{color:var(--fl-ink);background:rgba(255,255,255,.55);border-color:rgba(255,255,255,.8)}
.fl-rule{height:3px;width:4rem;border-radius:999px;background:linear-gradient(90deg,var(--fl-candy),var(--fl-lavender),var(--fl-sky))}

/* ---------- buttons ---------- */
.fl-btn{position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;gap:.5rem;
  border-radius:999px;padding:.8rem 1.6rem;font-size:.875rem;font-weight:600;line-height:1.2;white-space:nowrap;border:1px solid transparent;cursor:pointer;
  transition:transform .3s cubic-bezier(.2,.7,.2,1),box-shadow .3s,background .3s,border-color .3s,color .3s}
.fl-btn:hover{transform:translateY(-2px)}
.fl-btn:active{transform:translateY(0)}
.fl-btn-sm{padding:.62rem .9rem;font-size:.6875rem}
.fl-btn-lg{padding:1rem 2rem;font-size:.9375rem}
.fl-btn-primary{background:linear-gradient(135deg,var(--fl-candy),var(--fl-blush));color:var(--fl-ink);
  border-color:rgba(255,255,255,.7);box-shadow:0 10px 24px -12px rgba(255,110,165,.75)}
.fl-btn-primary:hover{background:linear-gradient(135deg,#FF9DC1,var(--fl-candy));box-shadow:0 16px 30px -12px rgba(255,110,165,.85)}
.fl-btn-primary::after{content:'';position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.6) 50%,transparent 65%);
  transform:translateX(-130%);transition:transform .9s ease}
.fl-btn-primary:hover::after{transform:translateX(130%)}
.fl-btn-outline{background:rgba(255,255,255,.85);color:var(--fl-ink);border:1.5px solid var(--fl-lavender)}
.fl-btn-outline:hover{background:var(--fl-blush);border-color:var(--fl-candy)}
.fl-btn-plum{background:var(--fl-plum);color:#fff}
.fl-btn-plum:hover{background:var(--fl-ink);box-shadow:0 16px 30px -14px rgba(46,31,66,.7)}
.fl-btn-white{background:#fff;color:var(--fl-ink);box-shadow:0 12px 26px -14px rgba(46,31,66,.45)}
.fl-btn-white:hover{background:var(--fl-tint-blush);box-shadow:0 18px 32px -14px rgba(46,31,66,.5)}
.fl-btn-ghost{background:rgba(255,255,255,.07);color:#fff;border:1.5px solid rgba(255,255,255,.4)}
.fl-btn-ghost:hover{background:rgba(255,255,255,.16);border-color:#fff}
.fl-link{display:inline-flex;align-items:center;gap:.25rem;font-weight:600;color:var(--fl-rose);cursor:pointer;transition:gap .3s,color .3s}
.fl-link:hover{gap:.5rem;color:var(--fl-ink)}
.fl-iconbtn{display:flex;height:2.25rem;width:2.25rem;align-items:center;justify-content:center;border-radius:999px;cursor:pointer;
  background:rgba(255,255,255,.95);color:var(--fl-ink);border:1px solid var(--fl-border);
  box-shadow:0 6px 16px -8px rgba(157,127,181,.6);transition:transform .3s,background .3s,border-color .3s}
.fl-iconbtn:hover{transform:scale(1.1);background:var(--fl-candy);border-color:var(--fl-candy)}
.fl-arrow{display:flex;height:2.5rem;width:2.5rem;align-items:center;justify-content:center;border-radius:999px;cursor:pointer;
  background:#fff;color:var(--fl-ink);border:1.5px solid var(--fl-lavender);transition:transform .3s,background .3s,border-color .3s}
.fl-arrow:not(:disabled):hover{background:var(--fl-blush);border-color:var(--fl-candy)}
.fl-arrow:disabled{opacity:.4;cursor:default}
.fl-dot{height:.375rem;width:.375rem;border-radius:999px;background:var(--fl-lavender);cursor:pointer;transition:width .3s,background .3s}
.fl-dot-active{width:1.5rem;background:var(--fl-rose)}

/* ---------- chips + tabs ---------- */
.fl-chip{display:inline-flex;align-items:center;border-radius:999px;padding:.3rem .75rem;font-size:.6875rem;font-weight:600;
  color:var(--fl-ink);background:rgba(255,255,255,.92);border:1px solid var(--fl-border);backdrop-filter:blur(6px)}
.fl-tab{border-radius:999px;padding:.55rem 1.1rem;font-size:.75rem;font-weight:600;cursor:pointer;
  background:#fff;color:var(--fl-ink-soft);border:1px solid var(--fl-border);transition:transform .3s,background .3s,border-color .3s,box-shadow .3s}
.fl-tab:hover{transform:translateY(-2px);background:var(--fl-blush);border-color:var(--fl-candy)}
.fl-tab-active,.fl-tab-active:hover{background:linear-gradient(135deg,var(--fl-candy),var(--fl-lavender));color:var(--fl-ink);border-color:transparent;box-shadow:var(--fl-shadow-pink)}
.fl-verified{display:inline-flex;align-items:center;gap:.5rem;border-radius:999px;padding:.5rem 1rem;background:#fff;border:1px solid var(--fl-border)}

/* ---------- cards ---------- */
.fl-card{background:#fff;border:1px solid var(--fl-border);box-shadow:0 8px 24px -16px rgba(157,127,181,.4);
  transition:transform .5s cubic-bezier(.2,.7,.2,1),box-shadow .5s,border-color .5s}
.fl-card-hover:hover{transform:translateY(-8px);border-color:var(--fl-candy);box-shadow:var(--fl-shadow-pink)}
.fl-card-quiet:hover{border-color:var(--fl-candy)}
.fl-card:hover .fl-title{color:var(--fl-rose)}
.fl-title{transition:color .3s}
.fl-specs{border-top:1px solid var(--fl-border)}
.fl-specrow{border-bottom:1px dashed var(--fl-border)}
.fl-specrow:last-child{border-bottom:0}
.fl-icon-badge{display:inline-flex;height:3rem;width:3rem;align-items:center;justify-content:center;border-radius:1rem;
  background:linear-gradient(135deg,var(--fl-blush),var(--fl-lavender));color:var(--fl-ink)}
.fl-step{position:relative;z-index:1;display:inline-flex;height:3.5rem;width:3.5rem;align-items:center;justify-content:center;border-radius:999px;
  background:linear-gradient(135deg,var(--fl-candy),var(--fl-lavender));color:var(--fl-ink);border:4px solid #fff;
  font-family:var(--fl-font-display);font-size:1.125rem;font-weight:700;box-shadow:var(--fl-shadow-soft)}
.fl-avatar{display:inline-flex;height:2.25rem;width:2.25rem;flex-shrink:0;align-items:center;justify-content:center;border-radius:999px;
  background:linear-gradient(135deg,var(--fl-blush),var(--fl-baby));color:var(--fl-ink);font-size:.875rem;font-weight:700}
.fl-faq{background:var(--fl-bg);border:1px solid var(--fl-border);transition:background .3s,border-color .3s,box-shadow .3s}
.fl-faq-open{background:#FFEAF3;border-color:var(--fl-candy);box-shadow:var(--fl-shadow-soft)}
.fl-frame{background:linear-gradient(135deg,var(--fl-candy),var(--fl-lavender) 55%,var(--fl-sky))}
/* arch = semicircle top sized to the box ratio, soft rounded base */
.fl-arch-34{border-radius:50% 50% 1.5rem 1.5rem/37.5% 37.5% 1.5rem 1.5rem}
.fl-arch-45{border-radius:50% 50% 2rem 2rem/40% 40% 2rem 2rem}
.fl-badge{background:linear-gradient(135deg,var(--fl-candy),var(--fl-lavender));color:var(--fl-ink);box-shadow:var(--fl-shadow-pink)}
.fl-scrim{background:linear-gradient(to top,rgba(46,31,66,.88) 0%,rgba(46,31,66,.35) 45%,rgba(46,31,66,0) 100%)}
.fl-fade-y{-webkit-mask-image:linear-gradient(to bottom,transparent,#000 14%,#000 86%,transparent);
  mask-image:linear-gradient(to bottom,transparent,#000 14%,#000 86%,transparent)}

/* ---------- interaction: spotlight, tilt, progress ---------- */
.fl-spot{position:relative;isolation:isolate;overflow:hidden}
.fl-spot::before{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:0;transition:opacity .35s;
  background:radial-gradient(360px circle at var(--x,50%) var(--y,50%),rgba(255,200,221,.65),transparent 60%)}
.fl-spot:hover::before{opacity:1}
.fl-tilt{transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));
  transition:transform .5s cubic-bezier(.2,.7,.2,1);will-change:transform}
.fl-tilt:hover{transition:transform .12s linear}
.fl-progress{position:fixed;top:0;left:0;right:0;z-index:60;height:3px;pointer-events:none;
  transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,var(--fl-candy),var(--fl-lavender),var(--fl-sky))}

/* ---------- reduced motion ---------- */
@media (prefers-reduced-motion:reduce){
  .fl-root *,.fl-root *::before,.fl-root *::after{animation:none!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
  .fl-blob,.fl-tilt{transform:none!important}
}
`;

/* =========================================================
   SMALL HELPERS
========================================================= */

/** Typed helper for setting CSS custom properties inline. */
function cv(vars: Record<string, string | number>): React.CSSProperties {
  return vars as unknown as React.CSSProperties;
}

/* =========================================================
   ANIMATION HOOKS
========================================================= */

function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true);
      return;
    }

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

/**
 * Tracks the pointer over a section and exposes it as --mx / --my
 * (-0.5 … 0.5). Children with .fl-blob drift with it. No re-renders.
 */
function useMouseParallax<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const frame = useRef(0);

  const onMouseMove = useCallback((e: React.MouseEvent<T>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty('--mx', x.toFixed(3));
      el.style.setProperty('--my', y.toFixed(3));
    });
  }, []);

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.style.setProperty('--mx', '0');
    el.style.setProperty('--my', '0');
  }, []);

  return { ref, onMouseMove, onMouseLeave };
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
        willChange: inView ? 'auto' : 'opacity, transform',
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
      <div className="fl-stat text-2xl tabular-nums sm:text-3xl md:text-4xl">
        {count}
        <span>{suffix}</span>
      </div>
      <div className="fl-muted mt-1 text-xs sm:text-sm">{label}</div>
    </div>
  );
}

/* =========================================================
   INTERACTIVE + DECORATIVE PIECES
========================================================= */

/** Gentle 3D tilt that follows a mouse pointer. Ignored on touch. */
function Tilt({
  children,
  className = '',
  max = 7,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', `${(px * max * 2).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${(-py * max * 2).toFixed(2)}deg`);
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--rx', '0deg');
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      className={`fl-tilt ${className}`}
    >
      {children}
    </div>
  );
}

/** Card whose soft pink glow follows the cursor. */
function Spotlight({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={onMove} className={`fl-spot ${className}`}>
      {children}
    </div>
  );
}

/** Hanging pendant lamp — a classic interior-design silhouette. */
function Lamp({
  className = '',
  style,
  shade = '#FFAFCC',
  glow = '#FFF8FB',
  cord = '#9D7FB5',
}: {
  className?: string;
  style?: React.CSSProperties;
  shade?: string;
  glow?: string;
  cord?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 140"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* cord */}
      <line x1="50" y1="0" x2="50" y2="52" stroke={cord} strokeWidth="2" />
      {/* shade */}
      <path
        d="M20 96 C20 60, 34 52, 50 52 C66 52, 80 60, 80 96 Z"
        fill={shade}
      />
      {/* inner glow */}
      <ellipse cx="50" cy="96" rx="22" ry="5" fill={glow} opacity="0.9" />
      {/* light pool */}
      <path
        d="M28 96 L72 96 L82 128 L18 128 Z"
        fill={glow}
        opacity="0.28"
      />
    </svg>
  );
}

/** Paint roller with a soft stroke — a design/craft motif. */
function PaintRoller({
  className = '',
  style,
  roller = '#A2D2FF',
  handle = '#9D7FB5',
  stroke = '#FFC8DD',
}: {
  className?: string;
  style?: React.CSSProperties;
  roller?: string;
  handle?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 100"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* painted stroke underneath */}
      <path
        d="M6 84 Q30 74 60 82 T114 76"
        stroke={stroke}
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />
      {/* roller body */}
      <rect x="22" y="20" width="58" height="20" rx="10" fill={roller} />
      {/* roller bracket */}
      <path
        d="M80 30 H92 V46"
        stroke={handle}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      {/* handle */}
      <rect x="86" y="46" width="12" height="30" rx="6" fill={handle} />
    </svg>
  );
}

/** Fanned material swatch — interior-materials motif. */
function SwatchFan({
  className = '',
  style,
  colors = ['#CDB4DB', '#FFC8DD', '#FFAFCC', '#BDE0FE', '#A2D2FF'],
}: {
  className?: string;
  style?: React.CSSProperties;
  colors?: string[];
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {colors.map((c, i) => {
        const deg = -60 + i * 30;
        return (
          <rect
            key={i}
            x="46"
            y="6"
            width="9"
            height="46"
            rx="3"
            fill={c}
            transform={`rotate(${deg} 50 56)`}
          />
        );
      })}
      {/* rivet */}
      <circle cx="50" cy="56" r="5" fill="#2E1F42" />
      <circle cx="50" cy="56" r="2" fill="#FFF8FB" />
    </svg>
  );
}

/** Minimal arched doorway outline — echoes the fl-arch card shapes. */
function ArchOutline({
  className = '',
  style,
  stroke = '#9D7FB5',
  fill = 'transparent',
}: {
  className?: string;
  style?: React.CSSProperties;
  stroke?: string;
  fill?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 140"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M14 138 V56 A36 36 0 0 1 86 56 V138"
        fill={fill}
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Sparkle({
  className = '',
  style,
  color = '#FFAFCC',
}: {
  className?: string;
  style?: React.CSSProperties;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M50 0C54 30 70 46 100 50C70 54 54 70 50 100C46 70 30 54 0 50C30 46 46 30 50 0Z"
        fill={color}
      />
    </svg>
  );
}

/** Slow-floating interior motifs + twinkling sparkles. Used once, on purpose. */
function FloatingDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <Lamp
        className="fl-float absolute left-[3%] top-[8%] h-20 w-14 opacity-80 sm:h-24 sm:w-16"
        shade="#FFAFCC"
        glow="#FFC8DD"
      />
      <PaintRoller
        className="fl-float absolute right-[6%] top-[20%] h-14 w-16 opacity-75 sm:h-16 sm:w-20"
        style={{ animationDelay: '-3s' }}
      />
      <SwatchFan
        className="fl-float absolute bottom-[7%] left-[46%] hidden h-12 w-12 opacity-70 md:block"
        style={{ animationDelay: '-6s' }}
      />
      <ArchOutline
        className="fl-float absolute bottom-[18%] right-[8%] hidden h-20 w-14 opacity-50 lg:block"
        stroke="#CDB4DB"
        style={{ animationDelay: '-4.5s' }}
      />
      <Sparkle
        className="fl-twinkle absolute right-[15%] top-[7%] h-5 w-5"
        color="#A2D2FF"
      />
      <Sparkle
        className="fl-twinkle absolute bottom-[15%] left-[10%] h-4 w-4"
        color="#FFAFCC"
        style={{ animationDelay: '-1.4s' }}
      />
    </div>
  );
}

/** Soft scalloped edge. `fill` must equal the neighbouring section's background. */
function WaveDivider({
  fill,
  position = 'top',
}: {
  fill: string;
  position?: 'top' | 'bottom';
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute left-0 z-[1] block h-10 w-full sm:h-14 lg:h-[72px] ${
        position === 'top' ? '-top-px' : '-bottom-px rotate-180'
      }`}
    >
      <path
        d="M0 0H1440V36C1340 70 1240 78 1140 58C1040 38 940 6 840 14C740 22 640 66 540 74C440 82 340 62 240 44C140 26 70 22 0 34Z"
        style={{ fill }}
      />
    </svg>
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
   WHY FLOURISH + HOW WE WORK
========================================================= */

const WHY = [
  {
    icon: Sparkles,
    t: 'Premium Materials',
    d: 'Carefully selected materials sourced from established international manufacturers.',
  },
  {
    icon: Eye,
    t: 'Material Expertise',
    d: 'Guidance across flooring, walls, ceilings, windows, doors, and interior finishes.',
  },
  {
    icon: Layers,
    t: 'Professional Installation',
    d: 'Supply and installation handled together for a smoother project experience.',
  },
  {
    icon: BadgeCheck,
    t: 'After-Sales Support',
    d: 'Warranty coverage and dedicated support after installation.',
  },
];

const STEPS = [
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
    <div className="fl-specrow flex items-center justify-between gap-4 py-2">
      <span className="fl-muted text-[11px] font-medium">{label}</span>
      <span className="fl-ink max-w-[60%] text-right text-xs font-medium">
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
    <article className="fl-card fl-card-hover group relative flex h-full w-[260px] flex-shrink-0 flex-col overflow-hidden rounded-[1.75rem] sm:w-[280px] lg:w-[320px]">
      <div className="fl-bg-lav relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 260px, 320px"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
        />

        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

        <div className="absolute left-3 top-3">
          <span className="fl-chip">{product.subCategory}</span>
        </div>

        <button
          type="button"
          onClick={() =>
            openWhatsApp(getProductWhatsAppMessage(product, 'details'))
          }
          aria-label={`Ask about ${product.title} on WhatsApp`}
          className="fl-iconbtn absolute right-3 top-3"
        >
          <MessageCircle className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="fl-ink text-base font-bold sm:text-lg">{price}</span>
          <span className="fl-rose text-xs font-medium capitalize">
            {String(product.category).replace(/-/g, ' ')}
          </span>
        </div>

        <Link href={`/catalog/${product.slug}`} className="mt-2 block">
          <h3 className="fl-title fl-ink line-clamp-2 text-base font-semibold tracking-tight">
            {product.title}
          </h3>
        </Link>

        <p className="fl-body mt-2 line-clamp-2 text-xs leading-5">
          {product.description}
        </p>

        <div className="fl-specs mt-4">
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
              className="fl-btn fl-btn-outline fl-btn-sm"
            >
              View Details
            </Link>

            <button
              type="button"
              onClick={() =>
                openWhatsApp(getProductWhatsAppMessage(product, 'quote'))
              }
              className="fl-btn fl-btn-primary fl-btn-sm"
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
            className="fl-link mt-3 w-full justify-center text-[11px]"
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
          className="fl-arrow"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => scroll('right')}
          disabled={!canRight}
          aria-label="Scroll right"
          className="fl-arrow"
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
        className="scrollbar-hide -mt-3 flex cursor-grab select-none gap-3 overflow-x-auto pb-6 pt-3 sm:gap-4"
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

      <div className="mt-2 flex items-center justify-center gap-2 sm:hidden">
        <button
          type="button"
          onClick={() => scroll('left')}
          disabled={!canLeft}
          aria-label="Scroll left"
          className="fl-arrow"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => scroll('right')}
          disabled={!canRight}
          aria-label="Scroll right"
          className="fl-arrow"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   SPECIALTIES — LIGHT
   Arched image frame, plank-floor texture, pointer-reactive glow
========================================================= */

function SpecialtiesSection() {
  const { ref, onMouseMove, onMouseLeave } = useMouseParallax<HTMLElement>();

  return (
    <section
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="fl-bg-soft fl-tex fl-tex-plank relative overflow-hidden py-16 sm:py-20 md:py-24"
    >
      <div
        aria-hidden="true"
        className="fl-blob fl-blob-pink -left-32 -top-24 h-[26rem] w-[26rem]"
        style={cv({ '--d': '34px' })}
      />
      <div
        aria-hidden="true"
        className="fl-blob fl-blob-blue -bottom-32 -right-24 h-[28rem] w-[28rem]"
        style={cv({ '--d': '-28px' })}
      />
      <FloatingDecor />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
              <div
                aria-hidden="true"
                className="fl-frame absolute inset-0 fl-arch-45 -translate-x-4 translate-y-4 sm:-translate-x-5 sm:translate-y-5"
              />
              <div className="fl-bg-lav relative aspect-[4/5] w-full overflow-hidden fl-arch-45 shadow-[0_30px_60px_-30px_rgba(157,127,181,0.75)]">
                <Image
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85&auto=format&fit=crop"
                  alt="Elegant interior with warm wooden flooring and modern furnishings"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              </div>

              <div className="fl-badge absolute -bottom-6 right-2 flex h-28 w-36 flex-col items-center justify-center rounded-[1.75rem] px-3 text-center sm:-right-6 sm:h-32 sm:w-40 md:h-36 md:w-44">
                <div className="text-2xl font-bold sm:text-3xl md:text-4xl">
                  <CountBadge target={33} suffix="+" />
                </div>
                <div className="mt-1 text-[11px] font-semibold sm:text-xs">
                  Years of Artistry
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div>
              <span className="fl-eyebrow">Our Specialties</span>

              <h2 className="fl-ink mt-5 text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                Transforming Houses
                <br />
                into <em className="fl-accent">Homes.</em>
              </h2>

              <div className="fl-rule mt-6" />

              <p className="fl-body mt-6 max-w-xl text-sm leading-7 sm:text-base">
                At Flourish Interiors, we believe a home is more than walls and
                floors — it is the canvas of a life well lived. Every material we
                source, every panel we install, every finish we recommend, is a
                quiet promise of comfort, durability and timeless taste.
              </p>

              <p className="fl-body mt-4 max-w-xl text-sm leading-7 sm:text-base">
                From sourcing the finest imported materials to the final brush
                of finish, our team treats your space with the reverence it
                deserves. Serving Pakistan with premium interior solutions.
              </p>

              <div
                className="mt-10 grid grid-cols-3 gap-4 border-t pt-6 sm:gap-6"
                style={{ borderColor: 'var(--fl-border)' }}
              >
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
    <div className="fl-fade-y relative grid h-[420px] grid-cols-2 gap-3 overflow-hidden sm:h-[480px] sm:gap-4 md:h-[560px] lg:h-[620px]">
      <div className="marquee-col marquee-up flex flex-col gap-3 sm:gap-4">
        {[...colA, ...colA].map((src, i) => (
          <div
            key={`a-${i}`}
            className="relative h-36 w-full flex-shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-white/5 sm:h-44 md:h-52"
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
            className="relative h-36 w-full flex-shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-white/5 sm:h-44 md:h-52"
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
   SPECIALTIES — DEEP PLUM (marquee + CTAs)
   The one dark moment on the page. Swap `fl-bg-plum` for
   `fl-bg-lav` (and the text classes) for a fully pastel look.
========================================================= */

function SpecialtiesDarkSection() {
  const collageImages = useMemo(
    () => PRODUCTS.slice(0, 12).map((p) => p.image).filter(Boolean),
    []
  );
  const { ref, onMouseMove, onMouseLeave } = useMouseParallax<HTMLElement>();

  return (
    <section
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="fl-bg-plum fl-tex fl-tex-plank-light relative overflow-hidden pb-20 pt-24 text-white sm:pb-24 sm:pt-28 md:pb-28 md:pt-32"
    >
      <WaveDivider fill="var(--fl-white)" position="top" />
      <WaveDivider fill="var(--fl-bg)" position="bottom" />

      <div
        aria-hidden="true"
        className="fl-blob fl-blob-pink -right-24 top-1/3 h-[24rem] w-[24rem] opacity-60"
        style={cv({ '--d': '30px' })}
      />
      <div
        aria-hidden="true"
        className="fl-blob fl-blob-lav -left-28 bottom-10 h-[22rem] w-[22rem] opacity-50"
        style={cv({ '--d': '-26px' })}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="max-w-xl">
              <span className="fl-eyebrow fl-eyebrow-dark">Our Specialties</span>

              <h2 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
                Transforming Houses
                <br />
                into <em className="fl-accent-light">Homes.</em>
              </h2>

              <p className="fl-on-plum mt-6 text-sm leading-7 sm:text-base">
                At Flourish Interiors, we believe a home is more than walls and
                floors — it is the canvas of a life well lived. Every material
                we source, every panel we install, every finish we recommend, is
                a quiet promise of comfort, durability and timeless taste.
              </p>

              <p className="fl-on-plum mt-4 text-sm leading-7 sm:text-base">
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
                  className="fl-btn fl-btn-primary"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Chat
                </button>

                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="fl-btn fl-btn-ghost"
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
   FINAL CTA
========================================================= */

function CtaSection() {
  const { ref, onMouseMove, onMouseLeave } = useMouseParallax<HTMLElement>();

  return (
    <section
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="fl-bg-cta relative overflow-hidden pb-16 pt-24 sm:pb-20 sm:pt-28 md:pb-24 md:pt-32"
    >
      <WaveDivider fill="var(--fl-bg)" position="top" />

      <div
        aria-hidden="true"
        className="fl-blob fl-blob-white -left-20 top-1/4 h-[22rem] w-[22rem]"
        style={cv({ '--d': '32px' })}
      />
      <div
        aria-hidden="true"
        className="fl-blob fl-blob-white -right-24 bottom-0 h-[24rem] w-[24rem]"
        style={cv({ '--d': '-30px' })}
      />
      <Lamp
        className="pointer-events-none absolute -left-6 bottom-2 h-32 w-24 opacity-50 sm:h-40 sm:w-28"
        shade="#FFFFFF"
        glow="#FFC8DD"
        cord="#FFC8DD"
      />
      <SwatchFan
        className="pointer-events-none absolute -right-4 top-20 h-24 w-24 opacity-50 sm:h-32 sm:w-32"
        colors={['#FFFFFF', '#FFC8DD', '#FFAFCC', '#CDB4DB', '#A2D2FF']}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <span className="fl-eyebrow fl-eyebrow-on-color">
            Start Your Project
          </span>

          <h2 className="fl-ink mt-5 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Let&apos;s find the right finish for your space.
          </h2>

          <p className="fl-ink mx-auto mt-5 max-w-2xl text-sm leading-7 md:text-base">
            Browse our materials, request samples, or speak directly with our
            team about your project requirements.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/catalog"
              className="fl-btn fl-btn-white fl-btn-lg w-full sm:w-auto"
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
              className="fl-btn fl-btn-plum fl-btn-lg w-full sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              Chat with Us
            </button>
          </div>
        </Reveal>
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
  const [testimonialsPaused, setTestimonialsPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const progressRef = useRef<HTMLDivElement>(null);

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

  // Testimonial autoplay — pauses while the visitor hovers or focuses it
  useEffect(() => {
    if (testimonialGroups.length <= 1 || testimonialsPaused) return;
    const id = setInterval(() => {
      setTestimonialIndex((c) => (c + 1) % testimonialGroups.length);
    }, 5500);
    return () => clearInterval(id);
  }, [testimonialGroups.length, testimonialsPaused]);

  // Scroll progress bar (no re-renders — writes straight to the element)
  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${p})`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const transformationProducts = PRODUCTS.slice(0, 6);

  return (
    <main className="fl-root min-h-screen font-sans antialiased">
      <style dangerouslySetInnerHTML={{ __html: THEME_CSS }} />
      <div ref={progressRef} aria-hidden="true" className="fl-progress" />

      <MaterialHero />

      {/* SPECIALTIES — LIGHT */}
      <SpecialtiesSection />

      {/* CURATED COLLECTIONS — arched "doorway" cards */}
      <section className="fl-bg-white relative py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 text-center sm:mb-12">
              <span className="fl-eyebrow">Service Showcase</span>

              <h2 className="fl-ink mt-4 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                Curated Collections
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {CATEGORIES.map((category, i) => {
              const image = getCategoryImage(category.slug);

              return (
                <Reveal key={category.slug} delay={i * 80}>
                  <Tilt>
                    <Link
                      href={`/catalog?category=${category.slug}`}
                      className="group fl-bg-lav relative block aspect-[3/4] overflow-hidden fl-arch-34 shadow-[0_24px_40px_-24px_rgba(157,127,181,0.7)]"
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

                      <div className="fl-scrim absolute inset-0" />

                      <div className="absolute inset-x-0 bottom-0 p-4 text-center sm:p-5">
                        <span className="text-[11px] font-medium text-white/80">
                          {category.count}
                        </span>

                        <h3 className="mt-1 text-base font-semibold text-white sm:text-lg">
                          {category.title}
                        </h3>

                        <div className="fl-ink mt-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold transition-colors group-hover:bg-[#FFC8DD]">
                          Explore
                          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </div>
                      </div>
                    </Link>
                  </Tilt>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SPECIALTIES — DEEP PLUM MARQUEE */}
      <SpecialtiesDarkSection />

      {/* PRODUCT SHOWCASE — CAROUSEL */}
      <section className="fl-bg-soft relative py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <span className="fl-eyebrow">Latest</span>

                <h2 className="fl-ink mt-4 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                  Popular Finishes
                </h2>

                <p className="fl-body mt-3 max-w-xl text-sm">
                  Compare materials, finishes, origins, and styles before you
                  decide.
                </p>
              </div>

              <Link href="/catalog" className="fl-link w-fit text-sm">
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
                  aria-pressed={activeCategory === tab.value}
                  className={`fl-tab ${
                    activeCategory === tab.value ? 'fl-tab-active' : ''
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
            <div className="fl-card rounded-3xl py-16 text-center">
              <p className="fl-body text-sm">
                No products found in this category.
              </p>

              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className="fl-btn fl-btn-primary mt-4"
              >
                View All Products
              </button>
            </div>
          )}
        </div>
      </section>

      {/* WHY FLOURISH */}
      <section className="fl-bg-baby fl-tex fl-tex-parquet relative overflow-hidden pb-16 pt-24 sm:pb-20 sm:pt-28 md:pb-24 md:pt-32">
        <WaveDivider fill="var(--fl-bg)" position="top" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 max-w-2xl sm:mb-12">
              <span className="fl-eyebrow">Why Flourish</span>

              <h2 className="fl-ink mt-4 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                More than materials.
                <br />A complete interior finish.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((item, i) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.t} delay={i * 120} className="h-full">
                  <Spotlight className="fl-card h-full rounded-3xl p-6 sm:p-7">
                    <span className="fl-icon-badge">
                      <Icon className="h-5 w-5" />
                    </span>

                    <h3 className="fl-ink mt-6 text-lg font-semibold sm:text-xl">
                      {item.t}
                    </h3>

                    <p className="fl-body mt-3 text-sm leading-6">{item.d}</p>
                  </Spotlight>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="fl-bg-white py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
            <Reveal>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="fl-frame absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] sm:translate-x-4 sm:translate-y-4"
                />
                <div className="fl-bg-lav relative aspect-[4/3] w-full overflow-hidden rounded-[2rem]">
                  <Image
                    src="/images/ceo-photo.svg"
                    alt="Omar Zulfiqar, Founder & Creative Director"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="max-w-xl">
                <span className="fl-eyebrow">Leadership</span>

                <h2 className="fl-ink mt-5 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                  A different perspective on interior materials.
                </h2>

                <div className="fl-body mt-7 space-y-5 text-sm leading-7 sm:text-base">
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

                <div
                  className="mt-8 border-t pt-5"
                  style={{ borderColor: 'var(--fl-border)' }}
                >
                  <div className="fl-display fl-ink text-xl font-semibold italic">
                    Omar Zulfiqar
                  </div>

                  <div className="fl-muted mt-1 text-sm">
                    Founder & Creative Director
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* RECENT TRANSFORMATIONS */}
      <section className="fl-bg-soft relative py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 md:flex-row md:items-end">
              <div>
                <span className="fl-eyebrow">Inspiration</span>

                <h2 className="fl-ink mt-4 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                  Recent Transformations
                </h2>

                <p className="fl-body mt-4 max-w-2xl text-sm leading-6">
                  Explore materials and finishes through the textures,
                  patterns, and surfaces that define an interior.
                </p>
              </div>

              <Link href="/catalog" className="fl-link w-fit text-sm">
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
                  className={`group fl-bg-lav relative block h-full overflow-hidden ${
                    index === 0 ? 'rounded-[2.25rem]' : 'rounded-3xl'
                  } ${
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

                  <div className="fl-scrim absolute inset-0" />

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <span className="fl-chip">{product.subCategory}</span>

                    <h3
                      className={`mt-3 font-semibold text-white ${
                        index === 0
                          ? 'text-2xl sm:text-3xl'
                          : 'text-lg sm:text-xl'
                      }`}
                    >
                      {product.title}
                    </h3>

                    <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-white sm:mt-4">
                      View Material
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK — a real sequence, so it keeps its numbers */}
      <section className="fl-bg-lav py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
              <span className="fl-eyebrow">How We Work</span>

              <h2 className="fl-ink mt-4 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                From material selection to installation.
              </h2>

              <p className="fl-body mt-4 text-sm leading-6">
                A straightforward process designed to make choosing and
                installing interior finishes easier.
              </p>
            </div>
          </Reveal>

          <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <div
              aria-hidden="true"
              className="absolute left-[12.5%] right-[12.5%] top-7 hidden border-t-2 border-dashed lg:block"
              style={{ borderColor: 'rgba(157,127,181,0.55)' }}
            />

            {STEPS.map((step, i) => (
              <Reveal key={step.number} delay={i * 120}>
                <div className="relative text-center">
                  <span className="fl-step">{step.number}</span>

                  <h3 className="fl-ink mt-5 text-lg font-semibold sm:text-xl">
                    {step.title}
                  </h3>

                  <p className="fl-body mx-auto mt-3 max-w-xs text-sm leading-6">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="fl-bg-white py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 text-center">
              <span className="fl-eyebrow">Good to Know</span>

              <h2 className="fl-ink mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Questions, answered.
              </h2>

              <p className="fl-body mt-4 text-sm">
                A few useful things to know before starting your project.
              </p>
            </div>
          </Reveal>

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <Reveal key={faq.question} delay={index * 60}>
                  <div
                    className={`fl-faq rounded-2xl ${
                      isOpen ? 'fl-faq-open' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      className="flex w-full items-center justify-between gap-4 rounded-2xl px-4 py-4 text-left sm:gap-5 sm:px-5 sm:py-5"
                    >
                      <span className="fl-ink flex items-start gap-3 text-sm font-semibold sm:text-base">
                        <HelpCircle className="fl-rose mt-0.5 h-4 w-4 flex-shrink-0" />
                        {faq.question}
                      </span>

                      <ChevronDown
                        className={`fl-lav h-4 w-4 flex-shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <div
                      id={`faq-panel-${index}`}
                      role="region"
                      className="overflow-hidden transition-all duration-300"
                      style={{
                        maxHeight: isOpen ? '340px' : '0px',
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <div className="px-4 pb-4 pl-11 sm:px-5 sm:pb-5 sm:pl-12">
                        <p className="fl-body text-sm leading-6">{faq.answer}</p>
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
      <section className="fl-bg-soft py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 text-center sm:mb-12">
              <span className="fl-eyebrow">Client Experiences</span>

              <h2 className="fl-ink mt-4 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                What our clients say.
              </h2>

              <p className="fl-body mx-auto mt-4 max-w-2xl text-sm leading-6">
                Feedback from homeowners and businesses who have worked with
                Flourish Interiors.
              </p>

              <div className="fl-verified mt-6">
                <BadgeCheck className="fl-lav h-4 w-4" />
                <span className="fl-ink text-xs font-semibold">
                  Verified Google Reviews
                </span>
              </div>
            </div>
          </Reveal>

          <div
            key={testimonialIndex}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            style={{ animation: 'fadeSlide 500ms cubic-bezier(.2,.7,.2,1) both' }}
            onMouseEnter={() => setTestimonialsPaused(true)}
            onMouseLeave={() => setTestimonialsPaused(false)}
            onFocus={() => setTestimonialsPaused(true)}
            onBlur={() => setTestimonialsPaused(false)}
          >
            {currentTestimonialGroup.map((testimonial, index) => (
              <article
                key={`${testimonial.name}-${index}`}
                className="fl-card fl-card-quiet flex min-h-[240px] flex-col justify-between rounded-3xl p-5 sm:min-h-[270px] sm:p-6"
              >
                <div>
                  <div
                    className="flex gap-1"
                    style={{ color: 'var(--fl-star)' }}
                    aria-label={`${testimonial.rating} out of 5 stars`}
                  >
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>

                  <p className="fl-body mt-5 text-sm leading-6">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                </div>

                <div
                  className="mt-7 border-t pt-4"
                  style={{ borderColor: 'var(--fl-border)' }}
                >
                  <div className="flex items-center gap-3">
                    <span className="fl-avatar" aria-hidden="true">
                      {testimonial.name.charAt(0).toUpperCase()}
                    </span>

                    <div>
                      <div className="fl-ink font-semibold">
                        {testimonial.name}
                      </div>

                      <div className="fl-muted text-xs">{testimonial.meta}</div>
                    </div>
                  </div>

                  {testimonial.reviewUrl && (
                    <a
                      href={testimonial.reviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="fl-link mt-4 text-[11px]"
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
                className="fl-arrow"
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
                    className={`fl-dot ${
                      testimonialIndex === index ? 'fl-dot-active' : ''
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextTestimonials}
                aria-label="Next testimonials"
                className="fl-arrow"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FINAL CTA */}
      <CtaSection />
    </main>
  );
}
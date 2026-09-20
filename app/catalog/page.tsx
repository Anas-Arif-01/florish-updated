import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { PRODUCTS } from '@/data/products';
import {
  Layers,
  ArrowUpRight,
  Sparkles,
  MessageCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title:
    'Product Catalog — Flooring, Wall Coverings & Interior Solutions | Flourish Interiors',
  description:
    'Browse our comprehensive catalog of premium flooring, wall coverings, ceilings, window blinds, and doors. Imported and curated products for residential and commercial spaces.',
  keywords:
    'flooring catalog, wall coverings, ceiling systems, window blinds, interior products, Islamabad, Pakistan',
  openGraph: {
    title: 'Product Catalog — Flourish Interiors',
    description: 'Premium interior products catalog',
    type: 'website',
    url: 'https://flourishinteriors.com/catalog',
  },
};

/* =========================================================
   PAGE-LOCAL ANIMATION + FOCUS RING (no theme tokens used)
========================================================= */

const PAGE_CSS = `
@keyframes cat-float{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-14px) rotate(6deg)}}
@keyframes cat-twinkle{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:.95;transform:scale(1.1)}}
.cat-float{animation:cat-float 9s ease-in-out infinite}
.cat-twinkle{animation:cat-twinkle 3.6s ease-in-out infinite}
main.catalog-page :focus-visible{outline:2px solid #9D7FB5;outline-offset:3px}
@media (prefers-reduced-motion:reduce){
  .cat-float,.cat-twinkle{animation:none!important}
}
`;

/* =========================================================
   DECORATIVE MOTIFS (server-safe — no hooks)
========================================================= */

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
      <circle cx="50" cy="56" r="5" fill="#2E1F42" />
      <circle cx="50" cy="56" r="2" fill="#FFF8FB" />
    </svg>
  );
}

function ArchOutline({
  className = '',
  style,
  stroke = '#9D7FB5',
}: {
  className?: string;
  style?: React.CSSProperties;
  stroke?: string;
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
        fill="none"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* =========================================================
   CATEGORY TABS
========================================================= */

const CATEGORY_TABS: {
  label: string;
  value: string | undefined;
  key: string;
}[] = [
  { label: 'All Items', value: undefined, key: 'all' },
  { label: 'Flooring', value: 'flooring', key: 'flooring' },
  { label: 'Wall Coverings', value: 'wall-coverings', key: 'wall-coverings' },
  { label: 'Ceilings', value: 'ceiling', key: 'ceiling' },
  {
    label: 'Window Coverings',
    value: 'window-coverings',
    key: 'window-coverings',
  },
  { label: 'Doors', value: 'doors', key: 'doors' },
];

/* =========================================================
   PAGE
========================================================= */

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const resolvedParams = await searchParams;
  const activeCategory = resolvedParams.category;

  const filteredProducts = activeCategory
    ? PRODUCTS.filter((p) => p.category === activeCategory)
    : PRODUCTS;

  const categories = CATEGORY_TABS.map((tab) => ({
    ...tab,
    count: tab.value
      ? PRODUCTS.filter((p) => p.category === tab.value).length
      : PRODUCTS.length,
  }));

  return (
    <main className="catalog-page min-h-screen bg-[#FFF8FB] font-sans text-[#3B2A4F] antialiased">
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />

      {/* =====================================================
          HERO — pastel gradient band
      ===================================================== */}
      <section className="relative overflow-hidden bg-[linear-gradient(115deg,#FFC8DD_0%,#FFAFCC_32%,#CDB4DB_68%,#A2D2FF_100%)] pb-24 pt-16 sm:pb-32 sm:pt-20 md:pt-24">
        {/* decorative soft glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-0 h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.6),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.6),transparent_65%)]"
        />

        {/* floating motifs */}
        <Sparkle
          className="cat-twinkle pointer-events-none absolute right-[12%] top-[18%] h-6 w-6"
          color="#FFFFFF"
        />
        <Sparkle
          className="cat-twinkle pointer-events-none absolute bottom-[22%] left-[8%] h-5 w-5"
          color="#FFFFFF"
          style={{ animationDelay: '-1.4s' }}
        />
        <ArchOutline
          className="cat-float pointer-events-none absolute left-[4%] top-[22%] hidden h-24 w-16 opacity-50 md:block"
          stroke="#FFFFFF"
        />
        <SwatchFan
          className="cat-float pointer-events-none absolute right-[4%] top-[30%] hidden h-20 w-20 opacity-60 md:block"
          style={{ animationDelay: '-3s' }}
          colors={['#FFFFFF', '#FFC8DD', '#FFAFCC', '#CDB4DB', '#A2D2FF']}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/55 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#3B2A4F]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D94F8C] shadow-[0_0_0_3px_rgba(255,175,204,0.4)]" />
            Catalog
          </span>

          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-[#3B2A4F] sm:text-5xl md:text-6xl">
            Product Catalog
          </h1>

          <div className="mt-6 h-[3px] w-16 rounded-full bg-[linear-gradient(90deg,#FFAFCC,#CDB4DB,#A2D2FF)]" />

          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#3B2A4F] sm:text-base">
            Explore our curated collection of premium flooring, wall
            treatments, ceilings, window coverings, and doors — sourced from
            manufacturers across China, Germany, Turkey, Switzerland, and
            Korea.
          </p>
        </div>
      </section>

      {/* =====================================================
          FILTERS + GRID — lifts over hero
      ===================================================== */}
      <section className="relative -mt-14 bg-[#FFF8FB] pb-16 sm:-mt-16 sm:pb-20 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category filter tabs */}
          <div className="rounded-3xl border border-[#EBD9F1] bg-white p-4 shadow-[0_8px_24px_-16px_rgba(157,127,181,0.4)] sm:p-5">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const isActive =
                  activeCategory === cat.value ||
                  (!activeCategory && !cat.value);

                return (
                  <Link
                    key={cat.key}
                    href={
                      cat.value
                        ? `/catalog?category=${cat.value}`
                        : '/catalog'
                    }
                    aria-current={isActive ? 'page' : undefined}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                      isActive
                        ? 'border border-transparent bg-[linear-gradient(135deg,#FFAFCC,#CDB4DB)] text-[#3B2A4F] shadow-[0_22px_46px_-18px_rgba(255,110,165,0.5)]'
                        : 'border border-[#EBD9F1] bg-white text-[#5B4A6E] hover:-translate-y-0.5 hover:border-[#FFAFCC] hover:bg-[#FFC8DD]'
                    }`}
                  >
                    {cat.label}
                    <span
                      className={`text-[11px] ${
                        isActive ? 'opacity-80' : 'opacity-60'
                      }`}
                    >
                      {cat.count}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Result count */}
          <div className="mb-6 mt-6 flex items-center justify-between gap-4">
            <p className="text-xs text-[#75668A] sm:text-sm">
              Showing{' '}
              <span className="font-semibold text-[#3B2A4F]">
                {filteredProducts.length}
              </span>{' '}
              product{filteredProducts.length !== 1 ? 's' : ''}
              {activeCategory ? (
                <>
                  {' '}
                  in{' '}
                  <span className="font-semibold capitalize text-[#A63D77]">
                    {activeCategory.replace(/-/g, ' ')}
                  </span>
                </>
              ) : null}
            </p>

            <Link
              href="/"
              className="hidden items-center gap-1 text-xs font-semibold text-[#A63D77] transition-all hover:gap-2 hover:text-[#3B2A4F] sm:inline-flex"
            >
              Back to Home
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[#EBD9F1] bg-white shadow-[0_8px_24px_-16px_rgba(157,127,181,0.4)] transition-all duration-500 hover:-translate-y-2 hover:border-[#FFAFCC] hover:shadow-[0_22px_46px_-18px_rgba(255,110,165,0.5)]"
                >
                  <Link
                    href={`/catalog/${product.slug}`}
                    className="block"
                    aria-label={`View ${product.title}`}
                  >
                    {/* Image */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4ECF8]">
                      {product.image ? (
                        <Image
                          src={product.image}
                          alt={product.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <Layers className="h-8 w-8 text-[#9D7FB5]" />
                        </div>
                      )}

                      {/* shine sweep */}
                      <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

                      {/* subcategory chip */}
                      <div className="absolute left-3 top-3">
                        <span className="inline-flex items-center rounded-full border border-[#EBD9F1] bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#3B2A4F] backdrop-blur-sm">
                          {product.subCategory}
                        </span>
                      </div>
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-medium capitalize text-[#A63D77]">
                        {String(product.category).replace(/-/g, ' ')}
                      </span>
                    </div>

                    <Link
                      href={`/catalog/${product.slug}`}
                      className="mt-2 block"
                    >
                      <h2 className="line-clamp-2 text-base font-semibold tracking-tight text-[#3B2A4F] transition-colors group-hover:text-[#A63D77] sm:text-lg">
                        {product.title}
                      </h2>
                    </Link>

                    <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#5B4A6E] sm:text-sm">
                      {product.description}
                    </p>

                    {/* Specs peek */}
                    <div className="mt-4 border-t border-[#EBD9F1]">
                      {product.specs?.material && (
                        <div className="flex items-center justify-between gap-3 border-b border-dashed border-[#EBD9F1] py-2">
                          <span className="text-[11px] font-medium text-[#75668A]">
                            Material
                          </span>
                          <span className="max-w-[62%] text-right text-xs font-medium text-[#3B2A4F]">
                            {product.specs.material}
                          </span>
                        </div>
                      )}
                      {product.specs?.finish && (
                        <div className="flex items-center justify-between gap-3 py-2">
                          <span className="text-[11px] font-medium text-[#75668A]">
                            Finish
                          </span>
                          <span className="max-w-[62%] text-right text-xs font-medium text-[#3B2A4F]">
                            {product.specs.finish}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* CTA row */}
                    <div className="mt-auto pt-5">
                      <Link
                        href={`/catalog/${product.slug}`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[#CDB4DB] bg-white/85 px-4 py-2.5 text-xs font-semibold text-[#3B2A4F] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFAFCC] hover:bg-[#FFC8DD]"
                      >
                        View Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* Empty state */
            <div className="rounded-3xl border border-[#EBD9F1] bg-white px-6 py-16 text-center shadow-[0_8px_24px_-16px_rgba(157,127,181,0.4)]">
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#FFC8DD,#CDB4DB)] text-[#3B2A4F]">
                <Sparkles className="h-5 w-5" />
              </span>

              <h2 className="mt-5 text-xl font-semibold text-[#3B2A4F]">
                No products found in this category.
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#5B4A6E]">
                Try another filter, or browse the full catalog to explore every
                material we carry.
              </p>

              <Link
                href="/catalog"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-white/70 bg-[linear-gradient(135deg,#FFAFCC,#FFC8DD)] px-6 py-3 text-sm font-semibold text-[#3B2A4F] shadow-[0_10px_24px_-12px_rgba(255,110,165,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-12px_rgba(255,110,165,0.85)]"
              >
                View All Products
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================
          CLOSING CTA
      ===================================================== */}
      <section className="relative overflow-hidden bg-[linear-gradient(115deg,#FFC8DD_0%,#FFAFCC_32%,#CDB4DB_68%,#A2D2FF_100%)] pb-16 pt-20 sm:pb-20 sm:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/4 h-[20rem] w-[20rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.6),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.6),transparent_65%)]"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/55 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#3B2A4F]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D94F8C] shadow-[0_0_0_3px_rgba(255,175,204,0.4)]" />
            Need Guidance?
          </span>

          <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[#3B2A4F] sm:text-3xl md:text-4xl">
            Not sure which material fits your space?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#3B2A4F] md:text-base">
            Request a physical sample, or speak directly with our team to
            narrow down the right finish.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="https://wa.me/923299906666?text=Hi!%20I%20would%20like%20guidance%20on%20choosing%20a%20material."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2E1F42] px-8 py-4 text-[15px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3B2A4F] hover:shadow-[0_16px_30px_-14px_rgba(46,31,66,0.7)] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              Chat with Us
            </a>

            <Link
              href="/"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-[15px] font-semibold text-[#3B2A4F] shadow-[0_12px_26px_-14px_rgba(46,31,66,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFF0F6] hover:shadow-[0_18px_32px_-14px_rgba(46,31,66,0.5)] sm:w-auto"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
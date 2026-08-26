import Link from 'next/link';
import Image from 'next/image'; // 1. Added Image import
import { PRODUCTS } from '@/data/products';
import { ArrowRight, Layers } from 'lucide-react';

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

  const categories = [
    { label: 'All Items', value: undefined },
    { label: 'Flooring', value: 'flooring' },
    { label: 'Wall Coverings', value: 'wall-coverings' },
    { label: 'Ceiling', value: 'ceiling' },
    { label: 'Window Coverings', value: 'window-coverings' },
    { label: 'Doors', value: 'doors' },
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">Product Catalog</h1>
        <p className="text-slate-500 text-sm mt-1">
          Explore our range of imported flooring, wall treatments, ceilings, and window blinds.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-200 pb-4">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.value || (!activeCategory && !cat.value);
          return (
            <Link
              key={cat.label}
              href={cat.value ? `/catalog?category=${cat.value}` : '/catalog'}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </Link>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <Link
            key={product.id}
            href={`/catalog/${product.slug}`}
            className="group bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* 2. Replaced icon container with Next.js Image */}
              <div className="relative w-full aspect-video bg-slate-100 rounded-xl mb-4 overflow-hidden border border-slate-100">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Layers className="w-8 h-8 text-slate-300 group-hover:text-emerald-500 transition-colors" />
                  </div>
                )}
              </div>

              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                {product.subCategory}
              </span>
              <h2 className="text-lg font-bold text-slate-900 mt-2 group-hover:text-emerald-600 transition-colors">
                {product.title}
              </h2>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-600 group-hover:text-emerald-600">
              <span>View Details & Specs</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
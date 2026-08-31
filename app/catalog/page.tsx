import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { PRODUCTS } from '@/data/products';
import { ArrowRight, Layers } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Product Catalog - Flooring, Wall Coverings & Interior Solutions | Flourish Interiors',
  description: 'Browse our comprehensive catalog of premium flooring, wall coverings, ceilings, window blinds, and doors. Imported and curated products for residential and commercial spaces.',
  keywords: 'flooring catalog, wall coverings, ceiling systems, window blinds, interior products, Karachi',
  openGraph: {
    title: 'Product Catalog - Flourish Interiors',
    description: 'Premium interior products catalog',
    type: 'website',
    url: 'https://flourishinteriors.com/catalog',
  },
};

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
    { label: 'All Items', value: undefined, count: PRODUCTS.length },
    { label: 'Flooring', value: 'flooring', count: PRODUCTS.filter(p => p.category === 'flooring').length },
    { label: 'Wall Coverings', value: 'wall-coverings', count: PRODUCTS.filter(p => p.category === 'wall-coverings').length },
    { label: 'Ceiling', value: 'ceiling', count: PRODUCTS.filter(p => p.category === 'ceiling').length },
    { label: 'Window Coverings', value: 'window-coverings', count: PRODUCTS.filter(p => p.category === 'window-coverings').length },
    { label: 'Doors', value: 'doors', count: PRODUCTS.filter(p => p.category === 'doors').length },
  ];

  return (
    <main className="bg-stone-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-stone-100 to-amber-50 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-serif font-light text-stone-900 mb-2">Product Catalog</h1>
          <p className="text-stone-600">
            Explore our curated collection of premium flooring, wall treatments, ceilings, window coverings, and doors.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Category Filter Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.value || (!activeCategory && !cat.value);
              return (
                <Link
                  key={cat.label}
                  href={cat.value ? `/catalog?category=${cat.value}` : '/catalog'}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-stone-900 text-white shadow-sm'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {cat.label}
                  <span className="ml-2 text-xs opacity-75">({cat.count})</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Product Count */}
        <div className="mb-6">
          <p className="text-sm text-stone-600">
            Showing <span className="font-semibold text-stone-900">{filteredProducts.length}</span> product{filteredProducts.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/catalog/${product.slug}`}
              className="group bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:border-amber-300 transition-all flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-video bg-stone-100 overflow-hidden border-b border-stone-200">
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
                    <Layers className="w-8 h-8 text-stone-300 group-hover:text-amber-500 transition-colors" />
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                    {product.subCategory}
                  </span>
                  <h2 className="text-lg font-serif text-stone-900 mt-2 group-hover:text-amber-600 transition-colors line-clamp-2">
                    {product.title}
                  </h2>
                  <p className="text-sm text-stone-600 mt-2 line-clamp-2">
                    {product.description}
                  </p>
                </div>

                {/* Price & CTA */}
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-1 rounded">
                    {product.priceRange}
                  </span>
                  <span className="text-xs font-semibold text-stone-700">View Details →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* No Products Message */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-stone-600">No products found in this category.</p>
            <Link
              href="/catalog"
              className="inline-block mt-4 px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
            >
              View All Products
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
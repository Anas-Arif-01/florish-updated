import { CatalogBrowser } from '@/components/CatalogCards';
import { PRODUCTS } from '@/data/products';
import type { FoundNode } from '@/data/menu-helpers';

export default function ProductCatalog({
  found,
}: {
  found: FoundNode | null;
}) {
  return (
    <section
      id="catalog-browser"
      className="bg-[#FFF8FB] pb-24 pt-10 sm:pb-24 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <CatalogBrowser found={found} products={PRODUCTS} />
      </div>
    </section>
  );
}

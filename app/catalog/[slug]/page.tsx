import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PRODUCTS } from '@/data/products';
import { MessageSquare, ArrowLeft, CheckCircle2 } from 'lucide-react';

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const product = PRODUCTS.find((p) => p.slug === resolvedParams.slug);

  if (!product) {
    notFound();
  }

  const whatsappMsg = `Hi Flourish Interiors, I am interested in *${product.title}* (${product.subCategory}). Could you please share detailed pricing and samples?`;
  const whatsappUrl = `https://wa.me/923000000000?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href="/catalog"
        className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-emerald-600 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-1" /> Back to Catalog
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative aspect-square rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center">
          <span className="text-slate-400 text-sm font-medium">Sample Preview</span>
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <span className="inline-block text-xs uppercase font-bold tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full mb-3">
              {product.subCategory}
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 mb-4">{product.title}</h1>

            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200/60 mb-6">
              <h2 className="text-sm font-bold text-slate-800 mb-3 uppercase tracking-wide">
                Product Specifications
              </h2>
              <ul className="space-y-2 text-xs text-slate-700">
                {product.specs.origin && (
                  <li className="flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 flex-shrink-0" />
                    <span><strong>Origin:</strong> {product.specs.origin}</span>
                  </li>
                )}
                {product.specs.material && (
                  <li className="flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 flex-shrink-0" />
                    <span><strong>Material:</strong> {product.specs.material}</span>
                  </li>
                )}
                {product.specs.thickness && (
                  <li className="flex items-start">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Thickness Options:</strong> {product.specs.thickness.join(', ')}</span>
                  </li>
                )}
                {product.specs.finishes && (
                  <li className="flex items-start">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Available Finishes:</strong> {product.specs.finishes.join(', ')}</span>
                  </li>
                )}
                {product.specs.types && (
                  <li className="flex items-start">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span><strong>Sub-Types / Styles:</strong> {product.specs.types.join(', ')}</span>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="space-y-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 px-6 rounded-xl text-sm transition-all shadow-sm"
            >
              <MessageSquare className="w-4 h-4" /> Get Quotation on WhatsApp
            </a>
            <Link
              href="/quote"
              className="w-full block text-center bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-3 px-6 rounded-xl text-sm transition-colors"
            >
              Calculate Estimated Area Coverage
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
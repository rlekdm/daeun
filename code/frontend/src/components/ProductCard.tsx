import { Image as ImageIcon } from 'lucide-react';
import type { Product } from '../api/mockData';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-black/[0.04] shadow-sm hover:shadow-md transition-all">
      <div className="aspect-[4/3] bg-surface flex items-center justify-center p-8">
        <ImageIcon className="w-12 h-12 text-gray-300" strokeWidth={1} />
      </div>
      <div className="p-6">
        <p className="text-xs text-muted font-medium uppercase mb-2">{product.brand}</p>
        <h3 className="text-base font-bold text-gray-900 line-clamp-2 leading-snug">{product.name}</h3>
        <p className="text-sm font-bold text-gray-900 mt-5">{product.price}</p>
      </div>
    </article>
  );
}

import { Heart, Image as ImageIcon } from 'lucide-react';
import type { Product } from '../api/mockData';

export default function WishlistCard({ item }: { item: Product }) {
  return (
    <div className="group bg-white p-6 rounded-[24px] border border-black/[0.04] shadow-sm hover:shadow-md transition-all flex items-center gap-6">
      <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300">
        <ImageIcon className="w-8 h-8" />
      </div>
      <div className="flex-1">
        <p className="text-[10px] text-gray-400 font-black uppercase">{item.brand}</p>
        <h4 className="font-bold text-gray-900 text-sm mb-1">{item.name}</h4>
        <p className="font-bold text-base">{item.price}</p>
      </div>
      <button aria-label="찜 해제" className="p-3 bg-gray-50 rounded-full text-red-500 hover:bg-red-50 transition-colors">
        <Heart className="w-5 h-5 fill-current" />
      </button>
    </div>
  );
}

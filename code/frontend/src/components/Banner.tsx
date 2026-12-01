import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Banner() {
  return (
    <div className="max-w-[1300px] mx-auto aspect-[21/9] rounded-[32px] bg-gray-100 relative overflow-hidden shadow-sm w-full">
      <img src="/hama_lowban1.jpg" alt="배너" className="w-full h-full object-cover" />
      <button aria-label="이전 배너" className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 rounded-full shadow-md flex items-center justify-center"><ChevronLeft className="w-6 h-6" /></button>
      <button aria-label="다음 배너" className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 rounded-full shadow-md flex items-center justify-center"><ChevronRight className="w-6 h-6" /></button>
    </div>
  );
}

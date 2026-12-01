import { useState } from 'react';
import { Search, Clock } from 'lucide-react';
import { recentSearches } from '../api/mockData';

export default function SearchBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full max-w-3xl mx-auto relative">
      <div className="relative z-[75]">
        <div className="absolute inset-y-0 left-0 flex items-center pl-6 pointer-events-none">
          <Search className="w-5 h-5 text-gray-400" />
        </div>
        <input
          type="search"
          onFocus={() => setIsOpen(true)}
          placeholder="어떤 상품의 최저가를 찾으시나요?"
          className="w-full py-4 pl-14 pr-6 bg-white border border-black/[0.06] rounded-2xl text-base shadow-sm focus:ring-2 focus:ring-black focus:outline-none"
        />
      </div>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-[60]" onClick={() => setIsOpen(false)} />
          <div className="absolute left-0 w-full bg-white rounded-2xl shadow-xl border border-black/[0.06] mt-2 z-[80] p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-gray-900">최근 검색어</h3>
              <button className="text-xs font-medium text-muted hover:text-black">전체 삭제</button>
            </div>
            <ul className="space-y-1">
              {recentSearches.map((item) => (
                <li key={item}>
                  <button className="w-full flex items-center gap-4 p-3 hover:bg-gray-50 rounded-xl text-left">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-base font-medium text-gray-700">{item}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}

import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import Banner from '../components/Banner';
import CategoryGrid from '../components/CategoryGrid';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../api/mockData';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('laptop');

  return (
    <main className="flex-1 flex flex-col gap-20 pb-24">
      <section className="w-full pt-5 pb-4 relative z-[70]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <SearchBar />
        </div>
      </section>

      <section className="w-full px-4 md:px-6">
        <Banner />
      </section>

      <section className="w-full">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <CategoryGrid categories={categories} activeId={activeCategory} onSelect={setActiveCategory} />
        </div>
      </section>

      <section className="w-full">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-gray-900">추천 상품</h2>
            <div className="flex gap-2">
              <button className="px-5 py-2.5 text-xs font-semibold bg-black text-white rounded-full">인기순</button>
              <button className="px-5 py-2.5 text-xs font-semibold bg-white border border-black/[0.06] text-muted rounded-full">최신순</button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>
    </main>
  );
}

import { Heart, Package, Bell, User } from 'lucide-react';
import WishlistCard from '../components/WishlistCard';
import { wishlistItems } from '../api/mockData';

const menu = [
  { label: '찜 목록', icon: Heart, active: true },
  { label: '최근 본 상품', icon: Package },
  { label: '알림 설정', icon: Bell },
  { label: '프로필 수정', icon: User },
];

export default function MyPage() {
  return (
    <div className="max-w-[1440px] mx-auto w-full px-4 md:px-8 py-12 flex flex-col md:flex-row gap-12 animate-in fade-in duration-500">
      <aside className="w-full md:w-64 flex flex-col gap-2">
        <h2 className="text-2xl font-bold mb-6">마이페이지</h2>
        <nav className="flex flex-col gap-1">
          {menu.map(({ label, icon: Icon, active }) => (
            <button
              key={label}
              className={`flex items-center gap-3 p-4 rounded-2xl text-left transition-all ${
                active ? 'bg-black text-white font-bold' : 'hover:bg-gray-100 text-gray-500'
              }`}
            >
              <Icon className="w-5 h-5" /> {label}
            </button>
          ))}
        </nav>
      </aside>

      <section className="flex-1">
        <div className="mb-10">
          <h3 className="text-xl font-bold mb-2">찜 목록</h3>
          <p className="text-gray-500 text-sm">관심 있는 상품의 최신 가격 정보를 확인하세요.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {wishlistItems.map((item) => <WishlistCard key={item.id} item={item} />)}
        </div>
      </section>
    </div>
  );
}

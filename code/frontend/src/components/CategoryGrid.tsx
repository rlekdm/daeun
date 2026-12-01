import type { Category } from '../api/mockData';

type Props = {
  categories: Category[];
  activeId: string;
  onSelect: (id: string) => void;
};

export default function CategoryGrid({ categories, activeId, onSelect }: Props) {
  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-4 md:gap-12 max-w-[1080px] mx-auto">
      {categories.map((cat) => {
        const active = cat.id === activeId;
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`group flex flex-col items-center justify-center p-4 md:p-8 rounded-3xl transition-all ${
              active ? 'bg-ink text-white shadow-md' : 'bg-transparent text-muted hover:bg-gray-50'
            }`}
          >
            <cat.icon className={`w-10 h-10 mb-4 ${active ? 'text-white' : 'text-muted group-hover:text-ink'}`} strokeWidth={1.5} />
            <span className="text-base font-bold">{cat.name}</span>
          </button>
        );
      })}
    </div>
  );
}

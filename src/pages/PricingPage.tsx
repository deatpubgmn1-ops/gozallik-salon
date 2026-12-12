import { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { BeautyService, CategoryId } from '../types/salon';
import { ALL_SERVICES } from '../data/services';
import { SERVICE_CATEGORIES } from '../data/categories';
import { formatDuration, formatUZS } from '../utils/formatters';

interface PricingPageProps {
  onViewService: (service: BeautyService) => void;
  onBookService: (service: BeautyService) => void;
}

export function PricingPage({ onViewService, onBookService }: PricingPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [search, setSearch] = useState('');

  const packages = useMemo(
    () => ALL_SERVICES.filter((s) => s.categoryId === 'packages'),
    []
  );

  const groupedCatalog = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SERVICE_CATEGORIES.filter(
      (cat) => selectedCategory === 'all' || cat.id === selectedCategory
    )
      .map((cat) => {
        const items = ALL_SERVICES.filter((s) => {
          if (s.categoryId !== cat.id) return false;
          if (!q) return true;
          return (
            s.title.toLowerCase().includes(q) ||
            s.shortDescription.toLowerCase().includes(q)
          );
        });
        return { category: cat, items };
      })
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, search]);

  return (
    <div className="py-12 lg:py-16 bg-[#FAF7F4] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-widest uppercase text-[#9B6156] mb-2">
            Shaffof narx siyosati
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#261E1B]">
            Xizmatlar va to‘plamlar narxlari
          </h1>
          <p className="mt-3 text-base text-[#6E5F58] leading-relaxed">
            Barcha {ALL_SERVICES.length} ta xizmat bo‘yicha aniq narxlar O‘zbekiston so‘mida (UZS) ko‘rsatilgan. Istalgan xizmatni tanlab, darhol vaqt band qilishingiz mumkin.
          </p>
        </div>

        {/* Highlight Luxury Packages */}
        <section className="mt-10">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#261E1B] mb-5">
            Maxsus hashamatli to‘plamlar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {packages.slice(0, 4).map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white border border-[#E6DCD4] rounded-sm p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#9B6156] font-medium">
                    {formatDuration(pkg.durationMinutes)}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#261E1B] mt-1.5 leading-snug">
                    {pkg.title}
                  </h3>
                  <p className="mt-2.5 text-xs text-[#6E5F58] leading-relaxed">
                    {pkg.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F3ECE6] flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-[#261E1B] tabular-nums">
                    {formatUZS(pkg.priceUZS)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onBookService(pkg)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#9B6156] hover:text-[#261E1B] cursor-pointer"
                  >
                    <span>Tanlash</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Filter & Search Bar */}
        <div className="mt-12 bg-white border border-[#E6DCD4] rounded-sm p-4 sm:p-5">
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-[#261E1B] text-white'
                    : 'bg-[#FAF7F4] text-[#6E5F58] hover:text-[#261E1B]'
                }`}
              >
                Barcha bo‘limlar
              </button>
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#9B6156] text-white'
                      : 'bg-[#FAF7F4] text-[#6E5F58] hover:text-[#261E1B]'
                  }`}
                >
                  {cat.shortName}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#6E5F58] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Narxlar jadvalidan qidirish..."
                aria-label="Narxlar jadvalidan qidirish"
                className="w-full pl-10 pr-8 py-2 text-sm bg-[#FAF7F4] border border-[#E6DCD4] rounded-sm text-[#261E1B] placeholder:text-[#8E7F77] focus:outline-none focus:border-[#9B6156]"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Qidiruvni tozalash"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E5F58] hover:text-[#261E1B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Full Price Tables */}
        <div className="mt-8 space-y-10">
          {groupedCatalog.length === 0 ? (
            <div className="bg-white border border-[#E6DCD4] rounded-sm p-10 text-center">
              <p className="font-display text-2xl font-semibold text-[#261E1B]">
                Mos xizmat topilmadi
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearch('');
                }}
                className="mt-4 px-5 py-2.5 bg-[#9B6156] text-white text-xs font-medium rounded-sm cursor-pointer"
              >
                Filtrlarni tozalash
              </button>
            </div>
          ) : (
            groupedCatalog.map(({ category, items }) => (
              <section
                key={category.id}
                className="bg-white border border-[#E6DCD4] rounded-sm overflow-hidden"
              >
                <div className="px-6 py-5 bg-[#F3ECE6]/60 border-b border-[#E6DCD4] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#261E1B]">
                      {category.name}
                    </h2>
                    <p className="text-xs text-[#6E5F58] mt-0.5">{category.description}</p>
                  </div>
                  <span className="text-xs font-medium text-[#6E5F58] tabular-nums whitespace-nowrap">
                    {items.length} ta xizmat
                  </span>
                </div>

                <div className="divide-y divide-[#F3ECE6]">
                  {items.map((service) => (
                    <div
                      key={service.id}
                      className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAF7F4]/70 transition-colors"
                    >
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onViewService(service)}
                          className="text-left text-[15px] font-medium text-[#261E1B] hover:text-[#9B6156] transition-colors cursor-pointer"
                        >
                          {service.title}
                        </button>
                        <p className="text-xs text-[#6E5F58] mt-0.5 line-clamp-1">
                          {service.shortDescription}
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                        <span className="text-xs text-[#6E5F58] whitespace-nowrap tabular-nums">
                          {formatDuration(service.durationMinutes)}
                        </span>
                        <span className="text-sm font-semibold text-[#261E1B] tabular-nums whitespace-nowrap min-w-[110px] text-right">
                          {formatUZS(service.priceUZS)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onBookService(service)}
                          className="px-3.5 py-2 text-xs font-medium border border-[#D8C9BE] text-[#261E1B] rounded-sm hover:bg-[#9B6156] hover:text-white hover:border-[#9B6156] transition-colors whitespace-nowrap min-h-[36px] cursor-pointer"
                        >
                          Yozilish
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

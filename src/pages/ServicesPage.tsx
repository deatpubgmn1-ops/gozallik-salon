import { useMemo, useState, useEffect } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { BeautyService, CategoryId } from '../types/salon';
import { ALL_SERVICES } from '../data/services';
import { SERVICE_CATEGORIES } from '../data/categories';
import { ServiceCard } from '../components/ServiceCard';

interface ServicesPageProps {
  initialCategory?: CategoryId | 'all';
  onViewService: (service: BeautyService) => void;
  onBookService: (service: BeautyService) => void;
}

type SortOrder = 'default' | 'price-asc' | 'price-desc' | 'duration-asc';

const PAGE_SIZE = 12;

export function ServicesPage({
  initialCategory = 'all',
  onViewService,
  onBookService,
}: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setSelectedCategory(initialCategory);
    setVisibleCount(PAGE_SIZE);
  }, [initialCategory]);

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = ALL_SERVICES.filter((service) => {
      const matchesCat =
        selectedCategory === 'all' || service.categoryId === selectedCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        service.title.toLowerCase().includes(query) ||
        service.shortDescription.toLowerCase().includes(query) ||
        service.categoryName.toLowerCase().includes(query)
      );
    });

    if (sortOrder === 'price-asc') {
      return [...list].sort((a, b) => a.priceUZS - b.priceUZS);
    }
    if (sortOrder === 'price-desc') {
      return [...list].sort((a, b) => b.priceUZS - a.priceUZS);
    }
    if (sortOrder === 'duration-asc') {
      return [...list].sort((a, b) => a.durationMinutes - b.durationMinutes);
    }
    return list;
  }, [selectedCategory, searchQuery, sortOrder]);

  const displayedServices = filteredServices.slice(0, visibleCount);
  const hasMore = visibleCount < filteredServices.length;

  const handleCategoryChange = (cat: CategoryId | 'all') => {
    setSelectedCategory(cat);
    setVisibleCount(PAGE_SIZE);
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortOrder('default');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="py-12 lg:py-16 bg-[#FAF7F4] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-widest uppercase text-[#9B6156] mb-2">
            Xizmatlar katalogi
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#261E1B]">
            Barcha go‘zallik xizmatlari va to‘plamlar
          </h1>
          <p className="mt-3 text-base text-[#6E5F58] leading-relaxed">
            {ALL_SERVICES.length} ta noyob muolaja orasidan o‘zingizga mos parvarishni qidiring, tafsilotlarni ko‘ring va qulay vaqtga onlayn yoziling.
          </p>
        </div>

        {/* Search & Sort Toolbar */}
        <div className="mt-8 bg-white border border-[#E6DCD4] rounded-sm p-4 sm:p-5">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#6E5F58] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Xizmat nomi yoki kalit so‘z bo‘yicha qidirish (masalan: balayaj, manikyur, massaj)..."
                aria-label="Xizmatlarni qidirish"
                className="w-full pl-10 pr-10 py-2.5 text-sm bg-[#FAF7F4] border border-[#E6DCD4] rounded-sm text-[#261E1B] placeholder:text-[#8E7F77] focus:outline-none focus:border-[#9B6156]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Qidiruvni tozalash"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E5F58] hover:text-[#261E1B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-[#6E5F58] hidden sm:block" />
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                aria-label="Narx va vaqt bo'yicha saralash"
                className="px-3.5 py-2.5 text-sm bg-[#FAF7F4] border border-[#E6DCD4] rounded-sm text-[#261E1B] focus:outline-none focus:border-[#9B6156] cursor-pointer"
              >
                <option value="default">Tavsiya etilgan tartib</option>
                <option value="price-asc">Narx: arzondan qimmatga</option>
                <option value="price-desc">Narx: qimmatdan arzonga</option>
                <option value="duration-asc">Vaqt: tezkordan uzoqqa</option>
              </select>
            </div>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div className="mt-4 pt-4 border-t border-[#F3ECE6] flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#261E1B] text-white'
                  : 'bg-[#FAF7F4] text-[#6E5F58] hover:bg-[#F3ECE6] hover:text-[#261E1B]'
              }`}
            >
              Barchasi ({ALL_SERVICES.length})
            </button>
            {SERVICE_CATEGORIES.map((cat) => {
              const count = ALL_SERVICES.filter((s) => s.categoryId === cat.id).length;
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer ${
                    active
                      ? 'bg-[#9B6156] text-white'
                      : 'bg-[#FAF7F4] text-[#6E5F58] hover:bg-[#F3ECE6] hover:text-[#261E1B]'
                  }`}
                >
                  {cat.shortName} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Summary */}
        <div className="mt-6 flex items-center justify-between gap-4 text-sm text-[#6E5F58]">
          <p className="tabular-nums">
            Ko‘rsatilmoqda: <span className="font-medium text-[#261E1B]">{displayedServices.length}</span> / {filteredServices.length} ta xizmat
          </p>
          {(selectedCategory !== 'all' || searchQuery || sortOrder !== 'default') && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-medium text-[#9B6156] hover:text-[#261E1B] underline underline-offset-4 cursor-pointer"
            >
              Filtrlarni tiklash
            </button>
          )}
        </div>

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="mt-8 bg-white border border-[#E6DCD4] rounded-sm p-12 text-center">
            <h2 className="font-display text-2xl font-semibold text-[#261E1B]">
              Mos keluvchi xizmat topilmadi
            </h2>
            <p className="mt-2 text-sm text-[#6E5F58] max-w-md mx-auto">
              Qidiruv so‘zini o‘zgartirib ko‘ring yoki barcha toifalarni ko‘rish uchun filtrlarni tozalang.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 px-5 py-2.5 bg-[#9B6156] text-white text-sm font-medium rounded-sm hover:bg-[#824D43] transition-colors cursor-pointer"
            >
              Barcha xizmatlarni ko‘rsatish
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {displayedServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onViewDetail={onViewService}
                  onBookService={onBookService}
                />
              ))}
            </div>

            {hasMore && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="px-6 py-3 bg-white border border-[#D8C9BE] text-sm font-medium text-[#261E1B] rounded-sm hover:bg-[#F3ECE6] transition-colors min-h-[44px] cursor-pointer"
                >
                  Yana {Math.min(PAGE_SIZE, filteredServices.length - visibleCount)} ta xizmatni yuklash
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredServices.length)}
                  className="px-6 py-3 text-sm font-medium text-[#9B6156] hover:text-[#261E1B] transition-colors min-h-[44px] cursor-pointer"
                >
                  Barchasini ko‘rsatish ({filteredServices.length})
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

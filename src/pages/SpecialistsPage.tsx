import { useMemo, useState } from 'react';
import { Calendar, Search, Star, X } from 'lucide-react';
import { Specialist, SpecialistGroup } from '../types/salon';
import { SPECIALISTS } from '../data/specialists';
import { SmartImage } from '../components/SmartImage';

interface SpecialistsPageProps {
  onSelectSpecialistForBooking: (specialist: Specialist) => void;
}

const GROUP_TABS: Array<{ key: SpecialistGroup | 'all'; label: string }> = [
  { key: 'all', label: 'Barcha mutaxassislar' },
  { key: 'hair', label: 'Soch stilistlari va koloristlar' },
  { key: 'nails', label: 'Manikyur va pedikyur' },
  { key: 'makeup', label: 'Vizajist va qosh ustalari' },
  { key: 'skincare', label: 'Kosmetolog va SPA' },
];

export function SpecialistsPage({ onSelectSpecialistForBooking }: SpecialistsPageProps) {
  const [group, setGroup] = useState<SpecialistGroup | 'all'>('all');
  const [search, setSearch] = useState('');
  const [activeProfile, setActiveProfile] = useState<Specialist | null>(null);

  const filteredSpecialists = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SPECIALISTS.filter((sp) => {
      const matchesGroup = group === 'all' || sp.group === group;
      if (!matchesGroup) return false;
      if (!q) return true;
      return (
        sp.name.toLowerCase().includes(q) ||
        sp.role.toLowerCase().includes(q) ||
        sp.specialties.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [group, search]);

  return (
    <div className="py-12 lg:py-16 bg-[#FAF7F4] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-widest uppercase text-[#9B6156] mb-2">
            Jamoamiz
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#261E1B]">
            Tajribali go‘zallik mutaxassislari
          </h1>
          <p className="mt-3 text-base text-[#6E5F58] leading-relaxed">
            BeautyBook jamoasida xalqaro sertifikatlarga ega 16 nafar yetakchi stilist, kolorist, neyl-usta, vizajist va kosmetolog faoliyat yuritadi.
          </p>
        </div>

        {/* Search & Department Tabs */}
        <div className="mt-8 bg-white border border-[#E6DCD4] rounded-sm p-4 sm:p-5">
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              {GROUP_TABS.map((tab) => {
                const count =
                  tab.key === 'all'
                    ? SPECIALISTS.length
                    : SPECIALISTS.filter((s) => s.group === tab.key).length;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setGroup(tab.key)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer ${
                      group === tab.key
                        ? 'bg-[#261E1B] text-white'
                        : 'bg-[#FAF7F4] text-[#6E5F58] hover:bg-[#F3ECE6] hover:text-[#261E1B]'
                    }`}
                  >
                    {tab.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#6E5F58] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Ism yoki yo‘nalish bo‘yicha qidirish..."
                aria-label="Mutaxassisni qidirish"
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

        {/* Specialists Grid */}
        {filteredSpecialists.length === 0 ? (
          <div className="mt-8 bg-white border border-[#E6DCD4] rounded-sm p-12 text-center">
            <h2 className="font-display text-2xl font-semibold text-[#261E1B]">
              Mutaxassis topilmadi
            </h2>
            <p className="mt-2 text-sm text-[#6E5F58]">
              Barcha mutaxassislarni ko‘rish uchun qidiruvni tozalang.
            </p>
            <button
              type="button"
              onClick={() => {
                setGroup('all');
                setSearch('');
              }}
              className="mt-5 px-5 py-2.5 bg-[#9B6156] text-white text-sm font-medium rounded-sm hover:bg-[#824D43] cursor-pointer"
            >
              Barchasini ko‘rsatish
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredSpecialists.map((sp) => (
              <article
                key={sp.id}
                className="bg-white border border-[#E6DCD4] rounded-sm overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(38,30,27,0.06)]"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setActiveProfile(sp)}
                    className="block w-full aspect-[4/3] overflow-hidden bg-[#F3ECE6] cursor-pointer text-left"
                  >
                    <SmartImage
                      src={sp.image}
                      alt={`${sp.name} — ${sp.role}`}
                      objectPosition={sp.imagePosition || 'object-center'}
                      fallbackTitle={sp.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </button>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#6E5F58] mb-2">
                      <span className="tabular-nums">{sp.experienceYears} yil tajriba</span>
                      <span className="inline-flex items-center gap-1 text-[#261E1B] font-medium tabular-nums">
                        <Star className="w-3.5 h-3.5 fill-[#B77D72] text-[#B77D72]" />
                        {sp.rating.toFixed(2)} ({sp.reviewsCount})
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProfile(sp)}
                      className="text-left cursor-pointer"
                    >
                      <h2 className="font-display text-2xl font-semibold text-[#261E1B] hover:text-[#9B6156] transition-colors">
                        {sp.name}
                      </h2>
                    </button>
                    <p className="text-sm font-medium text-[#9B6156] mt-0.5">{sp.role}</p>

                    <p className="mt-3 text-sm text-[#6E5F58] leading-relaxed">
                      {sp.bio}
                    </p>

                    <p className="mt-4 pt-4 border-t border-[#F3ECE6] text-xs text-[#6E5F58] leading-relaxed">
                      <span className="font-medium text-[#261E1B]">Asosiy yo‘nalishlar: </span>
                      {sp.specialties.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveProfile(sp)}
                    className="px-3.5 py-2 text-xs font-medium text-[#261E1B] border border-[#E6DCD4] rounded-sm hover:bg-[#F3ECE6] transition-colors min-h-[40px] cursor-pointer"
                  >
                    To‘liq profil
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectSpecialistForBooking(sp)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#9B6156] text-white text-xs font-medium rounded-sm hover:bg-[#824D43] transition-colors min-h-[40px] whitespace-nowrap cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Ustaga yozilish</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Specialist Detail Modal */}
      {activeProfile && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="specialist-modal-title"
          onClick={() => setActiveProfile(null)}
        >
          <div
            className="bg-white border border-[#E6DCD4] rounded-sm max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-[#F3ECE6]">
                <SmartImage
                  src={activeProfile.image}
                  alt={activeProfile.name}
                  objectPosition={activeProfile.imagePosition}
                  fallbackTitle={activeProfile.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#9B6156] font-medium">{activeProfile.role}</p>
                      <h2
                        id="specialist-modal-title"
                        className="font-display text-3xl font-semibold text-[#261E1B] mt-1"
                      >
                        {activeProfile.name}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveProfile(null)}
                      aria-label="Oynani yopish"
                      className="p-2 text-[#6E5F58] hover:text-[#261E1B] rounded-sm hover:bg-[#F3ECE6] cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#6E5F58]">
                    <span className="tabular-nums">{activeProfile.experienceYears} yil tajriba</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      Reyting: {activeProfile.rating.toFixed(2)} ({activeProfile.reviewsCount} ta izoh)
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-[#261E1B]/90 leading-relaxed">
                    {activeProfile.bio}
                  </p>

                  <dl className="mt-5 pt-4 border-t border-[#F3ECE6] space-y-2 text-xs">
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#6E5F58]">Ish jadvali:</dt>
                      <dd className="text-[#261E1B] font-medium text-right">{activeProfile.workDays}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#6E5F58]">Muloqot tillari:</dt>
                      <dd className="text-[#261E1B] font-medium text-right">{activeProfile.languages}</dd>
                    </div>
                    <div className="pt-1">
                      <dt className="text-[#6E5F58] mb-1">Ixtisosligi:</dt>
                      <dd className="text-[#261E1B]">{activeProfile.specialties.join(' · ')}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F3ECE6] flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveProfile(null)}
                    className="px-4 py-2.5 text-xs font-medium text-[#6E5F58] hover:text-[#261E1B] cursor-pointer"
                  >
                    Yopish
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = activeProfile;
                      setActiveProfile(null);
                      onSelectSpecialistForBooking(chosen);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#9B6156] text-white text-xs font-medium rounded-sm hover:bg-[#824D43] transition-colors cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Qabuliga yozilish</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

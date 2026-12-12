import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { GalleryItem, PageKey } from '../types/salon';
import { SmartImage } from '../components/SmartImage';

interface GalleryPageProps {
  onNavigate: (page: PageKey) => void;
}

const FILTER_OPTIONS: Array<{ key: GalleryItem['filterKey']; label: string }> = [
  { key: 'all', label: 'Barchasi' },
  { key: 'interior', label: 'Salon interyeri' },
  { key: 'hair', label: "Soch san'ati" },
  { key: 'nails', label: 'Manikyur' },
  { key: 'makeup', label: 'Makiyaj' },
  { key: 'spa', label: 'SPA va yuz' },
];

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [filter, setFilter] = useState<GalleryItem['filterKey']>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.filterKey === filter);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, items.length]);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <div className="py-12 lg:py-16 bg-[#FAF7F4] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#9B6156] mb-2">
              Atelye kundaligi
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#261E1B]">
              BeautyBook galereyasi
            </h1>
            <p className="mt-3 text-base text-[#6E5F58] leading-relaxed">
              Salonimizning sokin me’moriy muhiti, ustalarimiz ijodidan namunalar va parvarish marosimlari bilan tanishing.
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  setFilter(opt.key);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer ${
                  filter === opt.key
                    ? 'bg-[#261E1B] text-white'
                    : 'bg-white border border-[#E6DCD4] text-[#6E5F58] hover:text-[#261E1B]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-left bg-white border border-[#E6DCD4] rounded-sm overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F3ECE6]">
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  objectPosition={item.objectPosition}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-xs text-[#9B6156] mb-1.5">{item.category}</p>
                <h2 className="font-display text-2xl font-semibold text-[#261E1B] group-hover:text-[#9B6156] transition-colors">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-[#6E5F58] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="bg-white rounded-sm max-w-4xl w-full overflow-hidden border border-[#E6DCD4]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#261E1B]">
              <SmartImage
                src={activeItem.image}
                alt={activeItem.title}
                objectPosition={activeItem.objectPosition}
                fallbackTitle={activeItem.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Yopish"
                className="absolute top-3 right-3 w-10 h-10 bg-white/90 text-[#261E1B] rounded-sm flex items-center justify-center hover:bg-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Oldingi surat"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 text-[#261E1B] rounded-sm flex items-center justify-center hover:bg-white cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % items.length)
                    }
                    aria-label="Keyingi surat"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 text-[#261E1B] rounded-sm flex items-center justify-center hover:bg-white cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#9B6156]">{activeItem.category}</p>
                <h3 className="font-display text-2xl font-semibold text-[#261E1B]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#6E5F58]">{activeItem.description}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(null);
                  onNavigate('booking');
                }}
                className="px-5 py-2.5 bg-[#9B6156] text-white text-xs font-medium rounded-sm hover:bg-[#824D43] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Onlayn yozilish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

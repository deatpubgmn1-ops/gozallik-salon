import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { PageKey } from '../types/salon';

interface NavbarProps {
  currentPage: PageKey;
  onNavigate: (page: PageKey) => void;
  activeBookingsCount: number;
}

const PRIMARY_NAV_ITEMS: Array<{ key: PageKey; label: string }> = [
  { key: 'home', label: 'Bosh sahifa' },
  { key: 'services', label: 'Xizmatlar' },
  { key: 'specialists', label: 'Mutaxassislar' },
  { key: 'gallery', label: 'Galereya' },
  { key: 'pricing', label: 'Narxlar' },
  { key: 'about', label: 'Biz haqimizda' },
  { key: 'contact', label: 'Aloqa' },
  { key: 'dashboard', label: 'Kabinet' },
];

export function Navbar({ currentPage, onNavigate, activeBookingsCount }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  const handleLinkClick = (key: PageKey) => {
    onNavigate(key);
    setMobileOpen(false);
  };

  const isServicesActive = currentPage === 'services' || currentPage === 'service-detail';

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F4]/95 backdrop-blur-md border-b border-[#E6DCD4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-2xl lg:text-[28px] font-semibold tracking-tight text-[#261E1B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B6156]"
        >
          BeautyBook
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active =
              item.key === currentPage || (item.key === 'services' && isServicesActive);
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleLinkClick(item.key)}
                className={`relative py-1.5 text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9B6156] ${
                  active
                    ? 'text-[#261E1B]'
                    : 'text-[#6E5F58] hover:text-[#261E1B]'
                }`}
              >
                {item.label}
                {item.key === 'dashboard' && activeBookingsCount > 0 ? ` (${activeBookingsCount})` : ''}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#9B6156]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('booking')}
            className={`px-4 sm:px-5 py-2.5 text-xs sm:text-[13px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9B6156] ${
              currentPage === 'booking'
                ? 'bg-[#261E1B] text-[#FAF7F4]'
                : 'bg-[#9B6156] text-white hover:bg-[#824D43]'
            }`}
          >
            Onlayn yozilish
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#E6DCD4] text-[#261E1B] hover:bg-[#F3ECE6] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E6DCD4] bg-[#FAF7F4] px-4 py-4">
          <nav aria-label="Mobil navigatsiya" className="grid grid-cols-2 gap-2">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active =
                item.key === currentPage || (item.key === 'services' && isServicesActive);
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleLinkClick(item.key)}
                  className={`text-left px-3.5 py-3 rounded-sm text-sm font-medium transition-colors min-h-[44px] cursor-pointer ${
                    active
                      ? 'bg-[#F3DFE2]/70 text-[#261E1B] border border-[#B77D72]/40'
                      : 'text-[#6E5F58] hover:bg-[#F3ECE6] hover:text-[#261E1B]'
                  }`}
                >
                  {item.label}
                  {item.key === 'dashboard' && activeBookingsCount > 0
                    ? ` (${activeBookingsCount})`
                    : ''}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}

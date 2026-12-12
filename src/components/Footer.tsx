import { PageKey } from '../types/salon';

interface FooterProps {
  onNavigate: (page: PageKey) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#261E1B] text-[#FAF7F4] border-t border-[#3A2E2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-1">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-3xl font-semibold tracking-tight text-white cursor-pointer"
            >
              BeautyBook
            </button>
            <p className="mt-4 text-sm text-[#D6CBC4] leading-relaxed max-w-xs">
              Tabiiy go‘zallik, sokin hashamat va Yevropa standartidagi professional parvarishni birlashtirgan Toshkent go‘zallik atelyesi.
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-medium text-white mb-4">
              Asosiy bo‘limlar
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D6CBC4]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Bosh sahifa
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Xizmatlar katalogi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('specialists')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Mutaxassislar jamoasi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Ishlar galereyasi
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-medium text-white mb-4">
              Mijozlar uchun
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D6CBC4]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('pricing')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Narxlar jadvali
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Onlayn yozilish
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Shaxsiy kabinet va tarix
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Biz haqimizda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Aloqa va manzil
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-medium text-white mb-4">
              Toshkent Atelyesi
            </h3>
            <div className="space-y-2.5 text-sm text-[#D6CBC4]">
              <p>Amir Temur shoh ko‘chasi, 88A, Yunusobod tumani, Toshkent</p>
              <p>Har kuni: 09:00 – 21:00</p>
              <p className="tabular-nums text-white font-medium pt-1">+998 71 200 45 88</p>
              <p className="text-[#E6C5BE]">hello@beautybook.uz</p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A89A92]">
          <p>© {new Date().getFullYear()} BeautyBook Atelyesi. Barcha huquqlar himoyalangan.</p>
          <p>Toshkent, O‘zbekiston · Barcha narxlar UZSda ko‘rsatilgan</p>
        </div>
      </div>
    </footer>
  );
}

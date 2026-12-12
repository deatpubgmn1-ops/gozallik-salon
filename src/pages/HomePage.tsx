import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { BeautyService, CategoryId, PageKey } from '../types/salon';
import { SALON_IMAGES } from '../data/media';
import { SERVICE_CATEGORIES } from '../data/categories';
import { ALL_SERVICES } from '../data/services';
import { SmartImage } from '../components/SmartImage';
import { ServiceCard } from '../components/ServiceCard';

interface HomePageProps {
  onNavigate: (page: PageKey) => void;
  onSelectCategory: (categoryId: CategoryId) => void;
  onViewService: (service: BeautyService) => void;
  onBookService: (service: BeautyService) => void;
}

const TESTIMONIALS = [
  {
    name: 'Kamola Azizova',
    role: 'Arxitektor, Toshkent',
    quote:
      'Nilufar opa bilan Airtouch bo‘yashidan so‘ng sochlarim ilk bor bunday sog‘lom va tabiiy ko‘rinishga ega bo‘ldi. Salon muhiti esa sokin va nihoyatda didli.',
  },
  {
    name: 'Sabina Rahmonova',
    role: 'Tadbirkor, doimiy mijoz',
    quote:
      'Har ikki haftada manikyur va Kobido yuz massajiga kelaman. Onlayn yozilish juda qulay, ustalar esa har doim o‘z vaqtida kutib olishadi.',
  },
];

export function HomePage({
  onNavigate,
  onSelectCategory,
  onViewService,
  onBookService,
}: HomePageProps) {
  const featuredServices = ALL_SERVICES.filter((s) => s.featured).slice(0, 6);
  const highlightDisciplines: Array<{
    title: string;
    subtitle: string;
    categoryId: CategoryId;
    image: string;
  }> = [
    {
      title: 'Soch san’ati va koloristika',
      subtitle: 'Mualliflik kesimlari, Balayaj, Airtouch va molekulyar tiklash',
      categoryId: 'coloring',
      image: SALON_IMAGES.hairAtelier,
    },
    {
      title: 'Manikyur va pedikyur atelyesi',
      subtitle: 'Yaponcha jilo, apparat parvarishi va Smart-pedikyur',
      categoryId: 'manicure',
      image: SALON_IMAGES.nailAtelier,
    },
    {
      title: 'Makiyaj va kelinlar studiyasi',
      subtitle: 'Nude obrazlar, oqshom Smoky Eyes va qosh arxitekturasi',
      categoryId: 'makeup',
      image: SALON_IMAGES.makeupStudio,
    },
    {
      title: 'Yuz parvarishi va SPA marosimlari',
      subtitle: 'Gidropilling, Kobido massaji va issiq vulqon toshlari',
      categoryId: 'skincare',
      image: SALON_IMAGES.skincareSpa,
    },
  ];

  return (
    <div>
      {/* 1. Editorial Split Hero */}
      <section className="bg-[#FAF7F4] border-b border-[#E6DCD4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col justify-center py-2 lg:py-8"
            >
              <p className="text-xs font-medium tracking-widest uppercase text-[#9B6156] mb-4">
                Toshkent go‘zallik atelyesi
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold text-[#261E1B] leading-[1.08] tracking-tight">
                Tabiiy nafislik va sokin hashamat makoni
              </h1>
              <p className="mt-5 text-base sm:text-[17px] text-[#6E5F58] leading-relaxed max-w-lg">
                BeautyBook — soch san’ati, nozik manikyur, mualliflik makiyaji va terini tiklovchi SPA marosimlarini bir joyda jamlagan zamonaviy go‘zallik uyi.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#9B6156] text-white text-sm font-medium rounded-sm hover:bg-[#824D43] transition-colors min-h-[44px] whitespace-nowrap cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Onlayn yozilish</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#D8C9BE] text-[#261E1B] text-sm font-medium rounded-sm hover:bg-[#F3ECE6] transition-colors min-h-[44px] whitespace-nowrap cursor-pointer"
                >
                  <span>Xizmatlarni ko‘rish</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[480px] rounded-sm overflow-hidden border border-[#E6DCD4] bg-[#F3ECE6]">
                <SmartImage
                  src={SALON_IMAGES.heroInterior}
                  alt="BeautyBook hashamatli go'zallik saloni interyeri"
                  fallbackTitle="BeautyBook Toshkent Atelyesi"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* 4-Column Studio Strip Below Hero Split */}
          <div className="mt-10 lg:mt-14 pt-8 border-t border-[#E6DCD4] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div>
              <p className="font-display text-3xl sm:text-4xl font-semibold text-[#261E1B] tabular-nums">
                {ALL_SERVICES.length}+
              </p>
              <p className="mt-1 text-sm text-[#6E5F58]">Noyob go‘zallik xizmatlari va to‘plamlar</p>
            </div>
            <div>
              <p className="font-display text-3xl sm:text-4xl font-semibold text-[#261E1B] tabular-nums">
                16
              </p>
              <p className="mt-1 text-sm text-[#6E5F58]">Sertifikatlangan yetakchi mutaxassislar</p>
            </div>
            <div>
              <p className="font-display text-3xl sm:text-4xl font-semibold text-[#261E1B] tabular-nums">
                {SERVICE_CATEGORIES.length}
              </p>
              <p className="mt-1 text-sm text-[#6E5F58]">Ixtisoslashgan go‘zallik yo‘nalishlari</p>
            </div>
            <div>
              <p className="font-display text-3xl sm:text-4xl font-semibold text-[#261E1B] tabular-nums">
                4.97 / 5
              </p>
              <p className="mt-1 text-sm text-[#6E5F58]">Mijozlarimizning o‘rtacha bahosi</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Curated Disciplines Showcase */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E6DCD4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-[#9B6156] mb-2">
                Yo‘nalishlar
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#261E1B]">
                Asosiy go‘zallik san’atlari
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('pricing')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#9B6156] hover:text-[#261E1B] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>To‘liq narxlar jadvali</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlightDisciplines.map((item) => (
              <button
                key={item.categoryId}
                type="button"
                onClick={() => onSelectCategory(item.categoryId)}
                className="group text-left bg-[#FAF7F4] border border-[#E6DCD4] rounded-sm overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F3ECE6]">
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold text-[#261E1B] group-hover:text-[#9B6156] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#6E5F58] leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Signature Services Grid */}
      <section className="py-16 lg:py-20 bg-[#FAF7F4] border-b border-[#E6DCD4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-[#9B6156] mb-2">
                Tanlangan xizmatlar
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#261E1B]">
                Mijozlarimiz eng ko‘p tanlaydigan muolajalar
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#D8C9BE] bg-white text-sm font-medium text-[#261E1B] rounded-sm hover:bg-[#F3ECE6] transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
            >
              <span>Barcha {ALL_SERVICES.length} ta xizmat</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onViewDetail={onViewService}
                onBookService={onBookService}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Director Philosophy & Client Proof */}
      <section className="py-16 lg:py-24 bg-[#FBF0F1]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[3/4] max-w-md mx-auto lg:max-w-none rounded-sm overflow-hidden border border-[#E6DCD4] bg-[#F3ECE6]">
                <SmartImage
                  src={SALON_IMAGES.directorPortrait}
                  alt="Madina Karimova — BeautyBook bosh art-direktori"
                  objectPosition="object-top"
                  fallbackTitle="Madina Karimova"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-widest uppercase text-[#9B6156] mb-3">
                Atelye falsafasi
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#261E1B] leading-tight">
                “Haqiqiy go‘zallik — bu o‘zingizni tabiiy, xotirjam va ishonchli his qilishingizdir.”
              </h2>
              <p className="mt-5 text-base text-[#6E5F58] leading-relaxed">
                BeautyBook asoschisi va bosh art-direktori Madina Karimova boshchiligidagi 16 nafar mutaxassis har bir tashrifingizni shoshilinch protsedura emas, balki sizga bag‘ishlangan nozik dam olish soatiga aylantiradi.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-[#E6DCD4]">
                {TESTIMONIALS.map((item) => (
                  <blockquote
                    key={item.name}
                    className="bg-white border border-[#E6DCD4] rounded-sm p-5"
                  >
                    <p className="text-sm text-[#261E1B] leading-relaxed">
                      “{item.quote}”
                    </p>
                    <footer className="mt-4 pt-3 border-t border-[#F3ECE6]">
                      <p className="text-sm font-semibold text-[#261E1B]">{item.name}</p>
                      <p className="text-xs text-[#6E5F58]">{item.role}</p>
                    </footer>
                  </blockquote>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('specialists')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#261E1B] text-white text-sm font-medium rounded-sm hover:bg-[#3A2E2A] transition-colors min-h-[44px] cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Mutaxassislar bilan tanishish</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#9B6156] hover:text-[#261E1B] transition-colors px-2 py-2 cursor-pointer"
                >
                  <span>Biz haqimizda batafsil</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

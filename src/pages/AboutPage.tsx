import { ArrowRight, Check } from 'lucide-react';
import { PageKey } from '../types/salon';
import { SALON_IMAGES } from '../data/media';
import { SmartImage } from '../components/SmartImage';

interface AboutPageProps {
  onNavigate: (page: PageKey) => void;
}

const PILLARS = [
  {
    number: '01',
    title: 'Tibbiy darajadagi sterillik',
    description:
      'Barcha manikyur, pedikyur va kosmetologiya asboblari 4 bosqichli dezinfeksiya hamda B-sinf avtoklav sterilizatsiyasidan o‘tadi va har bir mijoz oldida individual kraft-paketdan ochiladi.',
  },
  {
    number: '02',
    title: 'Sertifikatlangan jahon brendlari',
    description:
      'Faqat original Kérastase, Olaplex, L’Oréal Professionnel, Dior Backstage, Charlotte Tilbury, Holy Land va InLei mahsulotlaridan foydalanamiz.',
  },
  {
    number: '03',
    title: 'Shoshilinchsiz individual yondashuv',
    description:
      'Har bir tashrifdan avval 10 daqiqalik bepul diagnostika va uslub maslahati o‘tkaziladi, shunda natija sizning xohishingizga to‘liq mos keladi.',
  },
  {
    number: '04',
    title: 'Vaqtni qadrlash va qulaylik',
    description:
      'Parallel xizmat ko‘rsatish (4 qo‘lda manikyur-pedikyur, bir vaqtda soch va makiyaj) orqali band mijozlarimizning qimmatli vaqtini tejaymiz.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#FAF7F4]">
      {/* Intro Split */}
      <section className="py-12 lg:py-20 border-b border-[#E6DCD4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-widest uppercase text-[#9B6156] mb-3">
                Bizning hikoyamiz
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#261E1B] leading-tight">
                BeautyBook — xotirjamlik va nafis parvarish uyi
              </h1>
              <p className="mt-5 text-base text-[#6E5F58] leading-relaxed">
                2019-yilda Toshkent markazida tashkil etilgan BeautyBook atelyesi oddiy go‘zallik salonidan ko‘ra ko‘proq — ayollar o‘ziga vaqt ajratadigan, estetik did va yuqori xizmat madaniyati jamlangan makon sifatida yaratilgan.
              </p>
              <p className="mt-4 text-base text-[#6E5F58] leading-relaxed">
                Bugungi kunda jamoamizda 16 nafar malakali usta faoliyat yuritadi. Biz tabiiy soch salomatligi, teri mikrobiomini asrash va klassik nafislikni zamonaviy texnologiyalar bilan uyg‘unlashtirish tarafdorimiz.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="px-6 py-3 bg-[#9B6156] text-white text-sm font-medium rounded-sm hover:bg-[#824D43] transition-colors cursor-pointer"
                >
                  Atelyega yozilish
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('specialists')}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#D8C9BE] bg-white text-[#261E1B] text-sm font-medium rounded-sm hover:bg-[#F3ECE6] transition-colors cursor-pointer"
                >
                  <span>Jamoamiz bilan tanishish</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-sm overflow-hidden border border-[#E6DCD4] bg-[#F3ECE6]">
                <SmartImage
                  src={SALON_IMAGES.heroInterior}
                  alt="BeautyBook Toshkent saloni zal ko'rinishi"
                  fallbackTitle="BeautyBook Interyeri"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Studio Pillars */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E6DCD4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-widest uppercase text-[#9B6156] mb-2">
              Sifat tamoyillari
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#261E1B]">
              Nima uchun mijozlar BeautyBookni tanlaydi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-[#FAF7F4] border border-[#E6DCD4] rounded-sm p-7"
              >
                <span className="font-display text-2xl font-semibold text-[#9B6156] tabular-nums">
                  {pillar.number}.
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#261E1B] mt-2">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-[#6E5F58] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Director Message */}
      <section className="py-16 lg:py-20 bg-[#FBF0F1]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[3/4] max-w-sm mx-auto lg:max-w-none rounded-sm overflow-hidden border border-[#E6DCD4] bg-[#F3ECE6]">
                <SmartImage
                  src={SALON_IMAGES.directorPortrait}
                  alt="Madina Karimova — BeautyBook asoschisi"
                  objectPosition="object-top"
                  fallbackTitle="Madina Karimova"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-widest uppercase text-[#9B6156] mb-2">
                Asoschi murojaati
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#261E1B]">
                Madina Karimova
              </h2>
              <p className="text-sm font-medium text-[#9B6156] mt-1">
                BeautyBook asoschisi va bosh art-direktori
              </p>
              <p className="mt-5 text-base text-[#261E1B]/90 leading-relaxed">
                “Salonimizni ochayotganimizda asosiy maqsadimiz — mijoz eshikdan kirgan ilk soniyadanoq iliq choy, sokin musiqa va o‘z ishining chinakam ustasi bilan uchrashishini ta’minlash edi. Biz trendlar ortidan ko‘r-ko‘rona quvmaymiz, aksincha har bir ayolning o‘ziga xos jozibasini ochib beramiz.”
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-[#6E5F58]">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#9B6156]" />
                  <span>Milan va Seul akademiyalarida muntazam malaka oshirish</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#9B6156]" />
                  <span>VIP kelinlar xonasi va maxsus choy marosimi</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#9B6156]" />
                  <span>Har bir xizmatdan so‘ng uy parvarishi bo‘yicha shaxsiy tavsiya</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

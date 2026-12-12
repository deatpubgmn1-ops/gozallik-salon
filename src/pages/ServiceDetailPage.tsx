import { ArrowLeft, Calendar, Check, Clock, ShieldCheck } from 'lucide-react';
import { BeautyService, Specialist } from '../types/salon';
import { ALL_SERVICES } from '../data/services';
import { SPECIALISTS } from '../data/specialists';
import { formatDuration, formatUZS } from '../utils/formatters';
import { SmartImage } from '../components/SmartImage';
import { ServiceCard } from '../components/ServiceCard';

interface ServiceDetailPageProps {
  service: BeautyService;
  onBack: () => void;
  onBookService: (service: BeautyService, specialist?: Specialist) => void;
  onViewService: (service: BeautyService) => void;
}

export function ServiceDetailPage({
  service,
  onBack,
  onBookService,
  onViewService,
}: ServiceDetailPageProps) {
  const qualifiedSpecialists = SPECIALISTS.filter((sp) =>
    sp.categories.includes(service.categoryId)
  );
  const relatedServices = ALL_SERVICES.filter(
    (s) => s.categoryId === service.categoryId && s.id !== service.id
  ).slice(0, 3);

  return (
    <div className="py-10 lg:py-16 bg-[#FAF7F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#6E5F58] hover:text-[#261E1B] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Xizmatlar katalogiga qaytish</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="aspect-[4/3] rounded-sm overflow-hidden border border-[#E6DCD4] bg-[#F3ECE6]">
              <SmartImage
                src={service.image}
                alt={service.title}
                fallbackTitle={service.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs text-[#6E5F58] mb-3">
                <span>{service.categoryName}</span>
                <span aria-hidden="true">·</span>
                <span>{formatDuration(service.durationMinutes)}</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#261E1B] leading-tight">
                {service.title}
              </h1>
              <p className="mt-4 text-base text-[#261E1B]/90 leading-relaxed">
                {service.fullDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#E6DCD4]">
              <div className="bg-white border border-[#E6DCD4] rounded-sm p-6">
                <h2 className="font-display text-xl font-semibold text-[#261E1B] mb-4">
                  Xizmat tarkibi
                </h2>
                <ul className="space-y-3">
                  {service.includes.map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-sm text-[#6E5F58]">
                      <Check className="w-4 h-4 text-[#9B6156] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-[#E6DCD4] rounded-sm p-6">
                <h2 className="font-display text-xl font-semibold text-[#261E1B] mb-4">
                  Afzalliklari
                </h2>
                <ul className="space-y-3">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-sm text-[#6E5F58]">
                      <Check className="w-4 h-4 text-[#9B6156] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Qualified Specialists */}
            <div className="pt-6 border-t border-[#E6DCD4]">
              <h2 className="font-display text-2xl font-semibold text-[#261E1B] mb-4">
                Ushbu yo‘nalishdagi mutaxassislarimiz
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {qualifiedSpecialists.map((sp) => (
                  <div
                    key={sp.id}
                    className="bg-white border border-[#E6DCD4] rounded-sm p-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-14 h-14 rounded-sm overflow-hidden bg-[#F3ECE6] shrink-0">
                        <SmartImage
                          src={sp.image}
                          alt={sp.name}
                          objectPosition={sp.imagePosition}
                          fallbackTitle={sp.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#261E1B] truncate">
                          {sp.name}
                        </p>
                        <p className="text-xs text-[#6E5F58] truncate">{sp.role}</p>
                        <p className="text-xs text-[#9B6156] mt-0.5 tabular-nums">
                          {sp.experienceYears} yil tajriba · {sp.rating}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onBookService(service, sp)}
                      className="px-3 py-2 text-xs font-medium border border-[#D8C9BE] text-[#261E1B] rounded-sm hover:bg-[#F3ECE6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Tanlash
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sticky Purchase / Booking Module */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white border border-[#E6DCD4] rounded-sm p-6 sm:p-8">
              <p className="text-xs text-[#6E5F58]">{service.categoryName}</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#261E1B] mt-1">
                {service.title}
              </h2>

              <div className="mt-6 py-5 border-y border-[#F3ECE6] flex items-baseline justify-between gap-4">
                <div>
                  <span className="block text-xs text-[#6E5F58]">Belgilangan narx</span>
                  <span className="font-display text-3xl font-semibold text-[#261E1B] tabular-nums">
                    {formatUZS(service.priceUZS)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-xs text-[#6E5F58]">Davomiyligi</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#261E1B]">
                    <Clock className="w-4 h-4 text-[#9B6156]" />
                    <span>{formatDuration(service.durationMinutes)}</span>
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm text-[#6E5F58]">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#9B6156] shrink-0 mt-0.5" />
                  <span>
                    Asboblarning 4 bosqichli avtoklav sterilligi va original Yevropa materiallari kafolati.
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onBookService(service)}
                className="mt-7 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#9B6156] text-white text-sm font-medium rounded-sm hover:bg-[#824D43] transition-colors min-h-[48px] cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Shu xizmatga onlayn yozilish</span>
              </button>

              <p className="mt-3 text-xs text-center text-[#6E5F58]">
                Oldindan to‘lov talab etilmaydi · Bekor qilish bepul
              </p>
            </div>
          </aside>
        </div>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#E6DCD4]">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#261E1B] mb-6">
              Shu toifadagi o‘xshash xizmatlar
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <ServiceCard
                  key={rel.id}
                  service={rel}
                  onViewDetail={onViewService}
                  onBookService={(s) => onBookService(s)}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

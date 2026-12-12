import { ArrowRight } from 'lucide-react';
import { BeautyService } from '../types/salon';
import { formatDuration, formatUZS } from '../utils/formatters';
import { SmartImage } from './SmartImage';

interface ServiceCardProps {
  service: BeautyService;
  onViewDetail: (service: BeautyService) => void;
  onBookService: (service: BeautyService) => void;
}

export function ServiceCard({ service, onViewDetail, onBookService }: ServiceCardProps) {
  return (
    <article className="group bg-white border border-[#E6DCD4] rounded-sm flex flex-col justify-between overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(38,30,27,0.06)]">
      <div>
        <button
          type="button"
          onClick={() => onViewDetail(service)}
          className="block w-full aspect-[4/3] overflow-hidden bg-[#F3ECE6] text-left cursor-pointer"
        >
          <SmartImage
            src={service.image}
            alt={service.title}
            fallbackTitle={service.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </button>

        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-2 text-xs text-[#6E5F58] mb-2">
            <span className="truncate">{service.categoryName}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap shrink-0">{formatDuration(service.durationMinutes)}</span>
          </div>

          <button
            type="button"
            onClick={() => onViewDetail(service)}
            className="text-left w-full cursor-pointer"
          >
            <h3 className="font-display text-xl sm:text-[22px] font-semibold text-[#261E1B] leading-snug group-hover:text-[#9B6156] transition-colors">
              {service.title}
            </h3>
          </button>

          <p className="mt-2.5 text-sm text-[#6E5F58] leading-relaxed line-clamp-2">
            {service.shortDescription}
          </p>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-4 border-t border-[#F3ECE6] flex items-center justify-between gap-3">
        <div>
          <span className="block text-[11px] text-[#6E5F58]">Xizmat narxi</span>
          <span className="text-[15px] font-semibold text-[#261E1B] tabular-nums whitespace-nowrap">
            {formatUZS(service.priceUZS)}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onViewDetail(service)}
            className="px-3 py-2 text-xs font-medium text-[#261E1B] border border-[#E6DCD4] rounded-sm hover:bg-[#F3ECE6] transition-colors whitespace-nowrap min-h-[40px] cursor-pointer"
          >
            Batafsil
          </button>
          <button
            type="button"
            onClick={() => onBookService(service)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#9B6156] text-white rounded-sm hover:bg-[#824D43] transition-colors whitespace-nowrap min-h-[40px] cursor-pointer"
          >
            <span>Yozilish</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

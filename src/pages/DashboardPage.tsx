import { useMemo, useState } from 'react';
import { Calendar, RotateCcw, Star } from 'lucide-react';
import { BeautyService, BookingRecord, BookingStatus, PageKey } from '../types/salon';
import { ALL_SERVICES } from '../data/services';
import { formatDuration, formatUZS, formatUzbekDate } from '../utils/formatters';

interface DashboardPageProps {
  bookings: BookingRecord[];
  onCancelBooking: (bookingId: string) => void;
  onRateBooking: (bookingId: string, rating: number) => void;
  onRebookService: (service: BeautyService) => void;
  onNavigate: (page: PageKey) => void;
}

const STATUS_TABS: Array<{ key: BookingStatus | 'all'; label: string }> = [
  { key: 'all', label: 'Barcha tashriflar' },
  { key: 'confirmed', label: 'Tasdiqlangan' },
  { key: 'completed', label: 'Yakunlangan' },
  { key: 'cancelled', label: 'Bekor qilingan' },
];

const STATUS_LABELS: Record<BookingStatus, string> = {
  confirmed: 'Tasdiqlangan',
  completed: 'Yakunlangan',
  cancelled: 'Bekor qilingan',
};

export function DashboardPage({
  bookings,
  onCancelBooking,
  onRateBooking,
  onRebookService,
  onNavigate,
}: DashboardPageProps) {
  const [statusFilter, setStatusFilter] = useState<BookingStatus | 'all'>('all');
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);

  const latestUser = bookings[0];
  const displayName = latestUser?.customerName || 'Malika Azimova';
  const displayPhone = latestUser?.customerPhone || '+998 90 123 45 67';

  const stats = useMemo(() => {
    const confirmed = bookings.filter((b) => b.status === 'confirmed').length;
    const completed = bookings.filter((b) => b.status === 'completed').length;
    const totalSpent = bookings
      .filter((b) => b.status !== 'cancelled')
      .reduce((acc, b) => acc + b.priceUZS, 0);
    return { confirmed, completed, totalSpent };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    if (statusFilter === 'all') return bookings;
    return bookings.filter((b) => b.status === statusFilter);
  }, [bookings, statusFilter]);

  const handleBookAgain = (booking: BookingRecord) => {
    const matched = ALL_SERVICES.find((s) => s.id === booking.serviceId) || ALL_SERVICES[0];
    onRebookService(matched);
  };

  return (
    <div className="py-12 lg:py-16 bg-[#FAF7F4] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Profile & Summary */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E6DCD4]">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-[#9B6156] mb-2">
              Mijoz shaxsiy kabineti (Demo)
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#261E1B]">
              Xush kelibsiz, {displayName}
            </h1>
            <p className="mt-2 text-sm text-[#6E5F58] tabular-nums">
              Telefon: {displayPhone} · Barcha yozilishlar ushbu qurilmada mahalliy saqlanadi
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('booking')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#9B6156] text-white text-sm font-medium rounded-sm hover:bg-[#824D43] transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Yangi tashrif band qilish</span>
          </button>
        </div>

        {/* Metrics Strip */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white border border-[#E6DCD4] rounded-sm p-6">
            <p className="text-xs text-[#6E5F58]">Faol yozilishlar</p>
            <p className="font-display text-3xl font-semibold text-[#261E1B] tabular-nums mt-1">
              {stats.confirmed} ta
            </p>
          </div>
          <div className="bg-white border border-[#E6DCD4] rounded-sm p-6">
            <p className="text-xs text-[#6E5F58]">Yakunlangan tashriflar</p>
            <p className="font-display text-3xl font-semibold text-[#261E1B] tabular-nums mt-1">
              {stats.completed} ta
            </p>
          </div>
          <div className="bg-white border border-[#E6DCD4] rounded-sm p-6">
            <p className="text-xs text-[#6E5F58]">Umumiy xizmatlar qiymati</p>
            <p className="font-display text-3xl font-semibold text-[#261E1B] tabular-nums mt-1">
              {formatUZS(stats.totalSpent)}
            </p>
          </div>
        </div>

        {/* Status Tabs */}
        <div className="mt-10 flex items-center gap-2 overflow-x-auto pb-1">
          {STATUS_TABS.map((tab) => {
            const count =
              tab.key === 'all'
                ? bookings.length
                : bookings.filter((b) => b.status === tab.key).length;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer ${
                  statusFilter === tab.key
                    ? 'bg-[#261E1B] text-white'
                    : 'bg-white border border-[#E6DCD4] text-[#6E5F58] hover:text-[#261E1B]'
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Booking History List */}
        <div className="mt-6 space-y-4">
          {filteredBookings.length === 0 ? (
            <div className="bg-white border border-[#E6DCD4] rounded-sm p-12 text-center">
              <h2 className="font-display text-2xl font-semibold text-[#261E1B]">
                Bu bo‘limda yozilishlar mavjud emas
              </h2>
              <p className="mt-2 text-sm text-[#6E5F58]">
                Yangi go‘zallik xizmatiga yozilish uchun onlayn qabul sahifasiga o‘ting.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="mt-5 px-5 py-2.5 bg-[#9B6156] text-white text-xs font-medium rounded-sm hover:bg-[#824D43] cursor-pointer"
              >
                Onlayn yozilish
              </button>
            </div>
          ) : (
            filteredBookings.map((booking) => (
              <article
                key={booking.id}
                className="bg-white border border-[#E6DCD4] rounded-sm p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-[#261E1B] tabular-nums">
                      {booking.confirmationCode}
                    </span>
                    <span aria-hidden="true" className="text-[#6E5F58]">·</span>
                    <span
                      className={
                        booking.status === 'confirmed'
                          ? 'text-[#9B6156] font-medium'
                          : booking.status === 'completed'
                          ? 'text-[#2D6A4F] font-medium'
                          : 'text-[#6E5F58]'
                      }
                    >
                      {STATUS_LABELS[booking.status]}
                    </span>
                    <span aria-hidden="true" className="text-[#6E5F58]">·</span>
                    <span className="text-[#6E5F58]">{booking.categoryName}</span>
                  </div>

                  <h2 className="font-display text-2xl font-semibold text-[#261E1B]">
                    {booking.serviceTitle}
                  </h2>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#6E5F58]">
                    <span>Mutaxassis: {booking.specialistName}</span>
                    <span className="tabular-nums">
                      {formatUzbekDate(booking.date)} · {booking.time}
                    </span>
                    <span>{formatDuration(booking.durationMinutes)}</span>
                  </div>

                  {booking.notes && (
                    <p className="text-xs text-[#6E5F58] pt-1">
                      Izoh: {booking.notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 shrink-0 border-t lg:border-t-0 pt-4 lg:pt-0 border-[#F3ECE6]">
                  <span className="font-display text-2xl font-semibold text-[#261E1B] tabular-nums">
                    {formatUZS(booking.priceUZS)}
                  </span>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {booking.status === 'completed' && (
                      <div className="flex items-center gap-1 mr-2" aria-label="Xizmatni baholash">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => onRateBooking(booking.id, star)}
                            aria-label={`${star} yulduz berish`}
                            className="p-0.5 cursor-pointer"
                          >
                            <Star
                              className={`w-4 h-4 ${
                                (booking.rating || 0) >= star
                                  ? 'fill-[#B77D72] text-[#B77D72]'
                                  : 'text-[#D8C9BE]'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    )}

                    {booking.status === 'confirmed' && (
                      <>
                        {confirmCancelId === booking.id ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                onCancelBooking(booking.id);
                                setConfirmCancelId(null);
                              }}
                              className="px-3 py-2 text-xs font-medium bg-[#7D3A30] text-white rounded-sm cursor-pointer"
                            >
                              Ha, bekor qilish
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmCancelId(null)}
                              className="px-3 py-2 text-xs font-medium border border-[#E6DCD4] text-[#6E5F58] rounded-sm cursor-pointer"
                            >
                              Qoldirish
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmCancelId(booking.id)}
                            className="px-3.5 py-2 text-xs font-medium border border-[#E6DCD4] text-[#6E5F58] hover:text-[#7D3A30] hover:border-[#B77D72] rounded-sm transition-colors cursor-pointer"
                          >
                            Bekor qilish
                          </button>
                        )}
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() => handleBookAgain(booking)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#FAF7F4] border border-[#D8C9BE] text-[#261E1B] hover:bg-[#F3ECE6] rounded-sm transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Qayta yozilish</span>
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

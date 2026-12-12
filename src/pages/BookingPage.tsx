import { useMemo, useState, useEffect, FormEvent } from 'react';
import { Calendar, Check, CheckCircle2, Clock, Search, UserCheck } from 'lucide-react';
import {
  BeautyService,
  BookingRecord,
  CategoryId,
  PageKey,
  Specialist,
} from '../types/salon';
import { ALL_SERVICES } from '../data/services';
import { SERVICE_CATEGORIES } from '../data/categories';
import { SPECIALISTS } from '../data/specialists';
import { formatDuration, formatUZS, formatUzbekDate, getNextDays } from '../utils/formatters';
import { SmartImage } from '../components/SmartImage';

interface BookingPageProps {
  initialService: BeautyService | null;
  initialSpecialist: Specialist | null;
  existingBookings: BookingRecord[];
  onCreateBooking: (booking: BookingRecord) => void;
  onNavigate: (page: PageKey) => void;
}

const TIME_SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
];

export function BookingPage({
  initialService,
  initialSpecialist,
  existingBookings,
  onCreateBooking,
  onNavigate,
}: BookingPageProps) {
  const days = useMemo(() => getNextDays(14), []);

  const [selectedService, setSelectedService] = useState<BeautyService>(
    initialService || ALL_SERVICES[0]
  );
  const [serviceCatFilter, setServiceCatFilter] = useState<CategoryId | 'all'>(
    initialService ? initialService.categoryId : 'all'
  );
  const [serviceSearch, setServiceSearch] = useState('');

  const [selectedSpecialistId, setSelectedSpecialistId] = useState<string>(
    initialSpecialist ? initialSpecialist.id : 'any'
  );
  const [selectedDate, setSelectedDate] = useState<string>(days[1]?.iso || days[0].iso);
  const [selectedTime, setSelectedTime] = useState<string>('11:00');

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('+998 ');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
      setServiceCatFilter(initialService.categoryId);
    }
  }, [initialService]);

  useEffect(() => {
    if (initialSpecialist) {
      setSelectedSpecialistId(initialSpecialist.id);
      if (!initialService) {
        const match = ALL_SERVICES.find((s) =>
          initialSpecialist.categories.includes(s.categoryId)
        );
        if (match) {
          setSelectedService(match);
          setServiceCatFilter(match.categoryId);
        }
      }
    }
  }, [initialSpecialist, initialService]);

  const filteredServices = useMemo(() => {
    const q = serviceSearch.trim().toLowerCase();
    return ALL_SERVICES.filter((s) => {
      const catMatch = serviceCatFilter === 'all' || s.categoryId === serviceCatFilter;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.categoryName.toLowerCase().includes(q)
      );
    });
  }, [serviceCatFilter, serviceSearch]);

  const matchingSpecialists = useMemo(() => {
    const qualified = SPECIALISTS.filter((sp) =>
      sp.categories.includes(selectedService.categoryId)
    );
    return qualified.length > 0 ? qualified : SPECIALISTS;
  }, [selectedService.categoryId]);

  useEffect(() => {
    if (
      selectedSpecialistId !== 'any' &&
      !matchingSpecialists.some((sp) => sp.id === selectedSpecialistId)
    ) {
      setSelectedSpecialistId(matchingSpecialists[0]?.id || 'any');
    }
  }, [matchingSpecialists, selectedSpecialistId]);

  const occupiedSlots = useMemo(() => {
    const taken = new Set<string>();
    existingBookings.forEach((b) => {
      if (
        b.status === 'confirmed' &&
        b.date === selectedDate &&
        (selectedSpecialistId === 'any' || b.specialistId === selectedSpecialistId)
      ) {
        taken.add(b.time);
      }
    });
    // Realistic static salon busy slots based on date index for interactive availability feel
    const daySeed = Number(selectedDate.slice(-2)) || 1;
    if (daySeed % 2 === 0) {
      taken.add('10:00');
      taken.add('15:30');
    } else {
      taken.add('13:00');
      taken.add('18:00');
    }
    return taken;
  }, [existingBookings, selectedDate, selectedSpecialistId]);

  useEffect(() => {
    if (occupiedSlots.has(selectedTime)) {
      const firstFree = TIME_SLOTS.find((t) => !occupiedSlots.has(t));
      if (firstFree) setSelectedTime(firstFree);
    }
  }, [occupiedSlots, selectedTime]);

  const selectedSpecialistObj =
    selectedSpecialistId === 'any'
      ? null
      : SPECIALISTS.find((sp) => sp.id === selectedSpecialistId) || null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = customerName.trim();
    const digitsOnly = customerPhone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setFormError('Iltimos, ism va familiyangizni to‘liq kiriting.');
      return;
    }
    if (digitsOnly.length < 9) {
      setFormError('Iltimos, amaldagi telefon raqamingizni kiriting (masalan: +998 90 123 45 67).');
      return;
    }

    setFormError('');
    const chosenSpecialist =
      selectedSpecialistObj || matchingSpecialists[0] || SPECIALISTS[0];
    const randomCode = `BB-${Math.floor(1000 + Math.random() * 9000)}`;

    const newBooking: BookingRecord = {
      id: `bk-${Date.now()}`,
      confirmationCode: randomCode,
      serviceId: selectedService.id,
      serviceTitle: selectedService.title,
      categoryName: selectedService.categoryName,
      priceUZS: selectedService.priceUZS,
      durationMinutes: selectedService.durationMinutes,
      specialistId: chosenSpecialist.id,
      specialistName:
        selectedSpecialistId === 'any'
          ? `${chosenSpecialist.name} (tavsiya etilgan)`
          : chosenSpecialist.name,
      date: selectedDate,
      time: selectedTime,
      customerName: cleanName,
      customerPhone: customerPhone.trim(),
      notes: notes.trim() || undefined,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    onCreateBooking(newBooking);
    setConfirmedBooking(newBooking);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedBooking) {
    return (
      <div className="py-12 lg:py-20 bg-[#FAF7F4] min-h-[75vh]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-white border border-[#E6DCD4] rounded-sm p-8 sm:p-10">
            <div className="flex items-center gap-3 text-[#9B6156] mb-4">
              <CheckCircle2 className="w-7 h-7" />
              <span className="text-xs font-medium tracking-widest uppercase">
                Yozilish tasdiqlandi
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#261E1B]">
              Sizning tashrifingiz muvaffaqiyatli band qilindi
            </h1>
            <p className="mt-3 text-sm text-[#6E5F58] leading-relaxed">
              Hurmatli {confirmedBooking.customerName}, sizni belgilangan vaqtda BeautyBook atelyesida kutib qolamiz. Buyurtma ma’lumotlari shaxsiy kabinetingizga saqlandi.
            </p>

            <div className="mt-7 bg-[#FAF7F4] border border-[#E6DCD4] rounded-sm p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6DCD4] pb-3">
                <span className="text-xs text-[#6E5F58]">Tasdiqlash kodi</span>
                <span className="text-sm font-semibold text-[#261E1B] tabular-nums">
                  {confirmedBooking.confirmationCode}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <span className="text-xs text-[#6E5F58]">Tanlangan xizmat</span>
                <span className="text-sm font-medium text-[#261E1B] text-right">
                  {confirmedBooking.serviceTitle}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-xs text-[#6E5F58]">Mutaxassis</span>
                <span className="text-sm font-medium text-[#261E1B] text-right">
                  {confirmedBooking.specialistName}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-xs text-[#6E5F58]">Sana va vaqt</span>
                <span className="text-sm font-medium text-[#261E1B] tabular-nums">
                  {formatUzbekDate(confirmedBooking.date)} · {confirmedBooking.time}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-xs text-[#6E5F58]">Davomiyligi</span>
                <span className="text-sm text-[#261E1B]">
                  {formatDuration(confirmedBooking.durationMinutes)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#E6DCD4]">
                <span className="text-xs text-[#6E5F58]">Jami narx</span>
                <span className="font-display text-2xl font-semibold text-[#261E1B] tabular-nums">
                  {formatUZS(confirmedBooking.priceUZS)}
                </span>
              </div>
            </div>

            <div className="mt-6 text-xs text-[#6E5F58]">
              <p>Manzil: Toshkent shahri, Amir Temur shoh ko‘chasi, 88A</p>
              <p className="mt-1">Ma’lumot uchun: +998 71 200 45 88</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="px-6 py-3 bg-[#9B6156] text-white text-sm font-medium rounded-sm hover:bg-[#824D43] transition-colors cursor-pointer"
              >
                Shaxsiy kabinetga o‘tish
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmedBooking(null);
                  setNotes('');
                }}
                className="px-6 py-3 border border-[#D8C9BE] text-[#261E1B] text-sm font-medium rounded-sm hover:bg-[#F3ECE6] transition-colors cursor-pointer"
              >
                Yana xizmatga yozilish
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 lg:py-16 bg-[#FAF7F4] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-[#9B6156] mb-2">
            Onlayn qabul
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#261E1B]">
            Qulay vaqtga onlayn yozilish
          </h1>
          <p className="mt-3 text-base text-[#6E5F58] leading-relaxed">
            Xizmat, mutaxassis, sana va soatni tanlang. Yozilish tasdiqlangach, barcha ma’lumotlar shaxsiy kabinetingizda saqlanadi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 4-Step Interactive Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-8">
            {/* Step 1: Service Selection */}
            <section className="bg-white border border-[#E6DCD4] rounded-sm p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-[#261E1B] mb-4">
                01. Xizmatni tanlang
              </h2>

              <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#6E5F58] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={serviceSearch}
                    onChange={(e) => setServiceSearch(e.target.value)}
                    placeholder="Xizmat nomini qidiring..."
                    aria-label="Xizmat nomini qidiring"
                    className="w-full pl-9 pr-3 py-2 text-sm bg-[#FAF7F4] border border-[#E6DCD4] rounded-sm text-[#261E1B] focus:outline-none focus:border-[#9B6156]"
                  />
                </div>
                <select
                  value={serviceCatFilter}
                  onChange={(e) => setServiceCatFilter(e.target.value as CategoryId | 'all')}
                  aria-label="Xizmat toifasini tanlash"
                  className="px-3 py-2 text-sm bg-[#FAF7F4] border border-[#E6DCD4] rounded-sm text-[#261E1B] focus:outline-none focus:border-[#9B6156]"
                >
                  <option value="all">Barcha toifalar ({ALL_SERVICES.length})</option>
                  {SERVICE_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="max-h-72 overflow-y-auto border border-[#E6DCD4] rounded-sm divide-y divide-[#F3ECE6]">
                {filteredServices.length === 0 ? (
                  <p className="p-6 text-sm text-[#6E5F58] text-center">
                    Mos xizmat topilmadi.
                  </p>
                ) : (
                  filteredServices.map((srv) => {
                    const isSelected = srv.id === selectedService.id;
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => setSelectedService(srv)}
                        className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#FBF0F1] border-l-0'
                            : 'hover:bg-[#FAF7F4]'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#261E1B] truncate">
                            {srv.title}
                          </p>
                          <p className="text-xs text-[#6E5F58] mt-0.5">
                            {srv.categoryName} · {formatDuration(srv.durationMinutes)}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-sm font-semibold text-[#261E1B] tabular-nums">
                            {formatUZS(srv.priceUZS)}
                          </span>
                          <span
                            className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                              isSelected
                                ? 'bg-[#9B6156] border-[#9B6156] text-white'
                                : 'border-[#D8C9BE]'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3" />}
                          </span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </section>

            {/* Step 2: Specialist Selection */}
            <section className="bg-white border border-[#E6DCD4] rounded-sm p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-[#261E1B] mb-1">
                02. Mutaxassisni tanlang
              </h2>
              <p className="text-xs text-[#6E5F58] mb-5">
                Tanlangan yo‘nalish ({selectedService.categoryName}) bo‘yicha ixtisoslashgan ustalar:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => setSelectedSpecialistId('any')}
                  className={`text-left p-4 rounded-sm border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                    selectedSpecialistId === 'any'
                      ? 'bg-[#FBF0F1] border-[#9B6156]'
                      : 'bg-[#FAF7F4] border-[#E6DCD4] hover:bg-[#F3ECE6]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-sm bg-white border border-[#E6DCD4] flex items-center justify-center shrink-0">
                      <UserCheck className="w-5 h-5 text-[#9B6156]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#261E1B]">
                        Ixtiyoriy bo‘sh mutaxassis
                      </p>
                      <p className="text-xs text-[#6E5F58]">Eng yaqin bo‘sh usta biriktiriladi</p>
                    </div>
                  </div>
                </button>

                {matchingSpecialists.map((sp) => {
                  const active = selectedSpecialistId === sp.id;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => setSelectedSpecialistId(sp.id)}
                      className={`text-left p-4 rounded-sm border transition-colors flex items-center gap-3.5 cursor-pointer ${
                        active
                          ? 'bg-[#FBF0F1] border-[#9B6156]'
                          : 'bg-[#FAF7F4] border-[#E6DCD4] hover:bg-[#F3ECE6]'
                      }`}
                    >
                      <div className="w-11 h-11 rounded-sm overflow-hidden bg-[#F3ECE6] shrink-0">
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
                        <p className="text-[11px] text-[#9B6156] tabular-nums mt-0.5">
                          {sp.experienceYears} yil tajriba · {sp.rating.toFixed(2)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 3: Interactive Date & Time Picker */}
            <section className="bg-white border border-[#E6DCD4] rounded-sm p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-[#261E1B] mb-5">
                03. Sana va vaqtni belgilang
              </h2>

              <p className="text-xs font-medium text-[#6E5F58] mb-2.5">Kunni tanlang:</p>
              <div className="flex items-center gap-2.5 overflow-x-auto pb-2">
                {days.map((d) => {
                  const active = selectedDate === d.iso;
                  return (
                    <button
                      key={d.iso}
                      type="button"
                      onClick={() => setSelectedDate(d.iso)}
                      className={`min-w-[78px] px-3 py-2.5 rounded-sm border text-center transition-colors shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#261E1B] border-[#261E1B] text-white'
                          : 'bg-[#FAF7F4] border-[#E6DCD4] text-[#261E1B] hover:bg-[#F3ECE6]'
                      }`}
                    >
                      <span
                        className={`block text-[11px] ${
                          active ? 'text-[#E6C5BE]' : 'text-[#6E5F58]'
                        }`}
                      >
                        {d.weekday}
                      </span>
                      <span className="block text-lg font-semibold tabular-nums mt-0.5">
                        {d.dayNum}
                      </span>
                      <span
                        className={`block text-[10px] ${
                          active ? 'text-[#D6CBC4]' : 'text-[#6E5F58]'
                        }`}
                      >
                        {d.month.slice(0, 3)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-xs font-medium text-[#6E5F58] mt-6 mb-2.5">
                Bo‘sh soatlar ({formatUzbekDate(selectedDate)}):
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-2">
                {TIME_SLOTS.map((slot) => {
                  const isBusy = occupiedSlots.has(slot);
                  const active = selectedTime === slot && !isBusy;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isBusy}
                      onClick={() => setSelectedTime(slot)}
                      className={`py-2.5 px-2 text-xs font-medium rounded-sm border tabular-nums transition-colors min-h-[40px] ${
                        isBusy
                          ? 'bg-[#F3ECE6]/50 border-[#E6DCD4] text-[#A89A92] line-through cursor-not-allowed'
                          : active
                          ? 'bg-[#9B6156] border-[#9B6156] text-white cursor-pointer'
                          : 'bg-white border-[#E6DCD4] text-[#261E1B] hover:border-[#9B6156] cursor-pointer'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 4: Customer Form */}
            <section className="bg-white border border-[#E6DCD4] rounded-sm p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-[#261E1B] mb-5">
                04. Aloqa ma’lumotlaringiz
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-medium text-[#261E1B] mb-1.5"
                  >
                    Ism va familiya *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Masalan: Malika Azimova"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F4] border border-[#E6DCD4] rounded-sm text-[#261E1B] focus:outline-none focus:border-[#9B6156]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-medium text-[#261E1B] mb-1.5"
                  >
                    Telefon raqami *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F4] border border-[#E6DCD4] rounded-sm text-[#261E1B] tabular-nums focus:outline-none focus:border-[#9B6156]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-medium text-[#261E1B] mb-1.5"
                >
                  Qo‘shimcha istak yoki izoh (ixtiyoriy)
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Masalan: allergiya, afzal ko‘rilgan rang yoki maxsus tilaklar..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F4] border border-[#E6DCD4] rounded-sm text-[#261E1B] focus:outline-none focus:border-[#9B6156]"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="mt-4 px-4 py-2.5 bg-[#FBF0F1] border border-[#B77D72] text-xs font-medium text-[#7D3A30] rounded-sm"
                >
                  {formError}
                </p>
              )}

              <div className="mt-6 pt-5 border-t border-[#F3ECE6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#6E5F58]">
                  To‘lov xizmat ko‘rsatilgandan so‘ng salonda amalga oshiriladi.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#9B6156] text-white text-sm font-medium rounded-sm hover:bg-[#824D43] transition-colors min-h-[48px] whitespace-nowrap cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Bronni tasdiqlash</span>
                </button>
              </div>
            </section>
          </form>

          {/* Sticky Booking Summary Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-white border border-[#E6DCD4] rounded-sm p-6 sm:p-7">
              <p className="text-xs font-medium tracking-widest uppercase text-[#9B6156] mb-3">
                Buyurtma xulosasi
              </p>
              <div className="aspect-[16/10] rounded-sm overflow-hidden bg-[#F3ECE6] mb-5">
                <SmartImage
                  src={selectedService.image}
                  alt={selectedService.title}
                  fallbackTitle={selectedService.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="font-display text-2xl font-semibold text-[#261E1B] leading-snug">
                {selectedService.title}
              </h3>
              <p className="text-xs text-[#6E5F58] mt-1">{selectedService.categoryName}</p>

              <dl className="mt-6 pt-5 border-t border-[#F3ECE6] space-y-3 text-sm">
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-[#6E5F58]">Mutaxassis:</dt>
                  <dd className="text-[#261E1B] font-medium text-right">
                    {selectedSpecialistObj
                      ? selectedSpecialistObj.name
                      : 'Ixtiyoriy bo‘sh mutaxassis'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#6E5F58]">Sana:</dt>
                  <dd className="text-[#261E1B] font-medium tabular-nums">
                    {formatUzbekDate(selectedDate)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#6E5F58]">Vaqt:</dt>
                  <dd className="text-[#261E1B] font-medium tabular-nums">{selectedTime}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[#6E5F58]">Davomiyligi:</dt>
                  <dd className="inline-flex items-center gap-1 text-[#261E1B]">
                    <Clock className="w-3.5 h-3.5 text-[#9B6156]" />
                    <span>{formatDuration(selectedService.durationMinutes)}</span>
                  </dd>
                </div>
              </dl>

              <div className="mt-6 pt-5 border-t border-[#E6DCD4] flex items-baseline justify-between">
                <span className="text-xs text-[#6E5F58]">Taxminiy summa</span>
                <span className="font-display text-3xl font-semibold text-[#261E1B] tabular-nums">
                  {formatUZS(selectedService.priceUZS)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

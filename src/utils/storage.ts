import { BookingRecord } from '../types/salon';

const BOOKINGS_STORAGE_KEY = 'beautybook_bookings_v1';
const MESSAGES_STORAGE_KEY = 'beautybook_messages_v1';

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  topic: string;
  message: string;
  createdAt: string;
}

function getOffsetDateISO(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

const DEFAULT_DEMO_BOOKINGS: BookingRecord[] = [
  {
    id: 'bk-demo-1',
    confirmationCode: 'BB-4821',
    serviceId: 'cl-03',
    serviceTitle: 'Balayaj (Balayage) quyosh nuri effekti',
    categoryName: "Soch bo'yash va parvarish",
    priceUZS: 1250000,
    durationMinutes: 210,
    specialistId: 'sp-nilufar',
    specialistName: 'Nilufar Rashidova',
    date: getOffsetDateISO(2),
    time: '11:30',
    customerName: 'Malika Azimova',
    customerPhone: '+998 90 123 45 67',
    notes: 'Tabiiy iliq karamel tusini afzal ko‘raman.',
    status: 'confirmed',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'bk-demo-2',
    confirmationCode: 'BB-3904',
    serviceId: 'mn-04',
    serviceTitle: 'Gel-lak (Shellac) bir tonli mukammal qoplama',
    categoryName: 'Manikyur',
    priceUZS: 260000,
    durationMinutes: 90,
    specialistId: 'sp-kamola',
    specialistName: 'Kamola Mirzayeva',
    date: getOffsetDateISO(-9),
    time: '14:00',
    customerName: 'Malika Azimova',
    customerPhone: '+998 90 123 45 67',
    status: 'completed',
    createdAt: new Date(Date.now() - 86400000 * 14).toISOString(),
    rating: 5,
    reviewNote: 'Juda pokiza va chiroyli manikyur, 3 haftadan beri ideal turibdi.',
  },
  {
    id: 'bk-demo-3',
    slugPlaceholder: undefined,
    confirmationCode: 'BB-3512',
    serviceId: 'sk-03',
    serviceTitle: 'Gidropilling (HydraFacial) chuqur namlantirish',
    categoryName: 'Yuz parvarishi',
    priceUZS: 650000,
    durationMinutes: 60,
    specialistId: 'sp-dilnoza',
    specialistName: 'Dilnoza Abdullaeva',
    date: getOffsetDateISO(-24),
    time: '16:30',
    customerName: 'Malika Azimova',
    customerPhone: '+998 90 123 45 67',
    status: 'completed',
    createdAt: new Date(Date.now() - 86400000 * 28).toISOString(),
    rating: 5,
  } as BookingRecord,
];

export function loadBookings(): BookingRecord[] {
  try {
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(DEFAULT_DEMO_BOOKINGS));
      return DEFAULT_DEMO_BOOKINGS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return DEFAULT_DEMO_BOOKINGS;
  } catch {
    return DEFAULT_DEMO_BOOKINGS;
  }
}

export function saveBookings(bookings: BookingRecord[]): void {
  try {
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota errors in restricted mode
  }
}

export function loadContactMessages(): ContactMessage[] {
  try {
    const raw = localStorage.getItem(MESSAGES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveContactMessage(msg: ContactMessage): void {
  try {
    const current = loadContactMessages();
    localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify([msg, ...current]));
  } catch {
    // Ignore storage errors
  }
}

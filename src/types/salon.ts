export type PageKey =
  | 'home'
  | 'services'
  | 'service-detail'
  | 'specialists'
  | 'gallery'
  | 'pricing'
  | 'booking'
  | 'about'
  | 'contact'
  | 'dashboard';

export type CategoryId =
  | 'haircuts'
  | 'coloring'
  | 'manicure'
  | 'pedicure'
  | 'makeup'
  | 'skincare'
  | 'spa'
  | 'packages';

export interface ServiceCategory {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  image: string;
  serviceCountLabel: string;
}

export interface BeautyService {
  id: string;
  slug: string;
  title: string;
  categoryId: CategoryId;
  categoryName: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  includes: string[];
  durationMinutes: number;
  priceUZS: number;
  isPackage?: boolean;
  featured?: boolean;
  image: string;
}

export type SpecialistGroup =
  | 'hair'
  | 'nails'
  | 'makeup'
  | 'skincare';

export interface Specialist {
  id: string;
  name: string;
  role: string;
  group: SpecialistGroup;
  categories: CategoryId[];
  experienceYears: number;
  rating: number;
  reviewsCount: number;
  languages: string;
  bio: string;
  specialties: string[];
  workDays: string;
  image: string;
  imagePosition?: string;
  featured?: boolean;
}

export type BookingStatus = 'confirmed' | 'completed' | 'cancelled';

export interface BookingRecord {
  id: string;
  confirmationCode: string;
  serviceId: string;
  serviceTitle: string;
  categoryName: string;
  priceUZS: number;
  durationMinutes: number;
  specialistId: string;
  specialistName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  customerName: string;
  customerPhone: string;
  notes?: string;
  status: BookingStatus;
  createdAt: string;
  rating?: number;
  reviewNote?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  filterKey: 'all' | 'interior' | 'hair' | 'nails' | 'makeup' | 'spa';
  description: string;
  image: string;
  aspectClass: string;
  objectPosition?: string;
}

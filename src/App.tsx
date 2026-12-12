import { useState, useEffect, useCallback } from 'react';
import {
  BeautyService,
  BookingRecord,
  CategoryId,
  PageKey,
  Specialist,
} from './types/salon';
import { ALL_SERVICES } from './data/services';
import { loadBookings, saveBookings } from './utils/storage';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { SpecialistsPage } from './pages/SpecialistsPage';
import { GalleryPage } from './pages/GalleryPage';
import { PricingPage } from './pages/PricingPage';
import { BookingPage } from './pages/BookingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DashboardPage } from './pages/DashboardPage';

const HASH_TO_PAGE: Record<string, PageKey> = {
  '#bosh-sahifa': 'home',
  '#xizmatlar': 'services',
  '#xizmat': 'service-detail',
  '#mutaxassislar': 'specialists',
  '#galereya': 'gallery',
  '#narxlar': 'pricing',
  '#onlayn-yozilish': 'booking',
  '#biz-haqimizda': 'about',
  '#aloqa': 'contact',
  '#kabinet': 'dashboard',
};

const PAGE_TO_HASH: Record<PageKey, string> = {
  home: '#bosh-sahifa',
  services: '#xizmatlar',
  'service-detail': '#xizmat',
  specialists: '#mutaxassislar',
  gallery: '#galereya',
  pricing: '#narxlar',
  booking: '#onlayn-yozilish',
  about: '#biz-haqimizda',
  contact: '#aloqa',
  dashboard: '#kabinet',
};

function getInitialPage(): PageKey {
  const hash = window.location.hash.split('?')[0];
  return HASH_TO_PAGE[hash] || 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>(getInitialPage);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [detailService, setDetailService] = useState<BeautyService>(ALL_SERVICES[0]);
  const [bookingService, setBookingService] = useState<BeautyService | null>(null);
  const [bookingSpecialist, setBookingSpecialist] = useState<Specialist | null>(null);
  const [bookings, setBookings] = useState<BookingRecord[]>(() => loadBookings());

  const navigateTo = useCallback((page: PageKey) => {
    setCurrentPage(page);
    const targetHash = PAGE_TO_HASH[page];
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialPage();
      setCurrentPage(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectCategory = (categoryId: CategoryId) => {
    setSelectedCategory(categoryId);
    navigateTo('services');
  };

  const handleViewService = (service: BeautyService) => {
    setDetailService(service);
    navigateTo('service-detail');
  };

  const handleBookService = (service: BeautyService, specialist?: Specialist) => {
    setBookingService(service);
    setBookingSpecialist(specialist || null);
    navigateTo('booking');
  };

  const handleSelectSpecialistForBooking = (specialist: Specialist) => {
    setBookingSpecialist(specialist);
    setBookingService(null);
    navigateTo('booking');
  };

  const handleCreateBooking = (newBooking: BookingRecord) => {
    setBookings((prev) => {
      const updated = [newBooking, ...prev];
      saveBookings(updated);
      return updated;
    });
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) => {
      const updated = prev.map((b) =>
        b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
      );
      saveBookings(updated);
      return updated;
    });
  };

  const handleRateBooking = (bookingId: string, rating: number) => {
    setBookings((prev) => {
      const updated = prev.map((b) =>
        b.id === bookingId ? { ...b, rating } : b
      );
      saveBookings(updated);
      return updated;
    });
  };

  const activeBookingsCount = bookings.filter((b) => b.status === 'confirmed').length;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F4] text-[#261E1B]">
      <Navbar
        currentPage={currentPage}
        onNavigate={(page) => {
          if (page === 'services') {
            setSelectedCategory('all');
          }
          if (page === 'booking') {
            setBookingService(null);
            setBookingSpecialist(null);
          }
          navigateTo(page);
        }}
        activeBookingsCount={activeBookingsCount}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onSelectCategory={handleSelectCategory}
            onViewService={handleViewService}
            onBookService={(s) => handleBookService(s)}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            initialCategory={selectedCategory}
            onViewService={handleViewService}
            onBookService={(s) => handleBookService(s)}
          />
        )}

        {currentPage === 'service-detail' && (
          <ServiceDetailPage
            service={detailService}
            onBack={() => navigateTo('services')}
            onBookService={handleBookService}
            onViewService={handleViewService}
          />
        )}

        {currentPage === 'specialists' && (
          <SpecialistsPage
            onSelectSpecialistForBooking={handleSelectSpecialistForBooking}
          />
        )}

        {currentPage === 'gallery' && <GalleryPage onNavigate={navigateTo} />}

        {currentPage === 'pricing' && (
          <PricingPage
            onViewService={handleViewService}
            onBookService={(s) => handleBookService(s)}
          />
        )}

        {currentPage === 'booking' && (
          <BookingPage
            initialService={bookingService}
            initialSpecialist={bookingSpecialist}
            existingBookings={bookings}
            onCreateBooking={handleCreateBooking}
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={navigateTo} />}

        {currentPage === 'contact' && <ContactPage />}

        {currentPage === 'dashboard' && (
          <DashboardPage
            bookings={bookings}
            onCancelBooking={handleCancelBooking}
            onRateBooking={handleRateBooking}
            onRebookService={(s) => handleBookService(s)}
            onNavigate={navigateTo}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}

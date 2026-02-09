import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TaglineSection } from './components/TaglineSection';
import { Fleet } from './components/Fleet';
import { Features } from './components/Features';
import { VehicleList } from './components/VehicleList';
import { VehicleDetail } from './components/VehicleDetail';
import { AboutUs } from './components/AboutUs';
import { BookingForm } from './components/BookingForm';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { CompanyLandingPage } from './components/CompanyLandingPage';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { useState } from 'react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'vehicles' | 'booking' | 'vehicleDetail' | 'company' | 'privacy'>('home');
  const [selectedVehicleId, setSelectedVehicleId] = useState<number | null>(null);

  const handleBookNow = () => {
    setCurrentPage('company');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewFleet = () => {
    const fleetSection = document.getElementById('fleet');
    if (fleetSection) {
      fleetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleViewVehicleDetail = (vehicleId: number) => {
    setSelectedVehicleId(vehicleId);
    setCurrentPage('vehicleDetail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: 'home' | 'vehicles' | 'booking' | 'company' | 'privacy') => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {currentPage !== 'company' && <Header onNavigate={handleNavigate} currentPage={currentPage} />}
      
      {currentPage === 'home' ? (
        <>
          <Hero onNavigate={handleBookNow} onViewFleet={handleViewFleet} />
          <TaglineSection />
          <Fleet onViewAll={() => handleNavigate('vehicles')} onViewDetail={handleViewVehicleDetail} onBookNow={handleBookNow} />
          <Features />
          <AboutUs />
        </>
      ) : currentPage === 'vehicles' ? (
        <VehicleList onViewDetail={handleViewVehicleDetail} onBookNow={handleBookNow} />
      ) : currentPage === 'vehicleDetail' && selectedVehicleId ? (
        <VehicleDetail 
          vehicleId={selectedVehicleId}
          onBack={() => {
            setCurrentPage('vehicles');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onBookNow={handleBookNow}
          onViewDetail={handleViewVehicleDetail}
        />
      ) : currentPage === 'company' ? (
        <CompanyLandingPage onBack={() => setCurrentPage('home')} />
      ) : currentPage === 'privacy' ? (
        <PrivacyPolicy onBack={() => setCurrentPage('home')} />
      ) : (
        <BookingForm />
      )}
      
      {currentPage !== 'vehicleDetail' && currentPage !== 'company' && currentPage !== 'privacy' && <Testimonials />}
      {currentPage !== 'company' && currentPage !== 'privacy' && <Footer onNavigate={(page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }} />}
    </div>
  );
}
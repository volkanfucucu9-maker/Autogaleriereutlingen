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
import { useState, useEffect } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'vehicles' | 'booking' | 'vehicleDetail' | 'company' | 'privacy'>('home');
  const [selectedVehicleId, setSelectedVehicleId] = useState<number | null>(null);

  // SEO Meta Tags - Google arama için
  useEffect(() => {
    const updateMetaTags = () => {
      const metaDescriptions: Record<string, { title: string; description: string; keywords: string }> = {
        home: {
          title: 'Transporter Vermietung Reutlingen | Autogalerie Reutlingen',
          description: 'Transporter mieten in Reutlingen - Günstige Preise für Small, Medium & Large Vans. Tages-, Wochen- und Monatsmiete verfügbar. 20 Jahre Erfahrung.',
          keywords: 'transporter mieten, van mieten, transporter vermietung, reutlingen, autogalerie, kleintransporter, kastenwagen'
        },
        vehicles: {
          title: 'Unsere Flotte - Transporter Mieten | Autogalerie Reutlingen',
          description: 'Entdecken Sie unsere Transporter-Flotte: Small Van (L1H1), Medium Van (L2H2), Large Van (L3H2). Flexibel mieten ab 59€ pro Tag.',
          keywords: 'transporter flotte, van auswahl, kleintransporter, mittelgroße transporter, große transporter, L1H1, L2H2, L3H2'
        },
        company: {
          title: 'Buchung - Transporter Reservieren | Autogalerie Reutlingen',
          description: 'Buchen Sie jetzt Ihren Transporter online - Einfach, schnell und zuverlässig. Flexible Mietzeiten und transparente Preise.',
          keywords: 'transporter buchen, online buchung, transporter reservierung, van mieten reutlingen'
        },
        privacy: {
          title: 'Datenschutzhinweise | Autogalerie Reutlingen',
          description: 'Datenschutzerklärung und Cookierichtlinien von Autogalerie Reutlingen. Informationen zum Schutz Ihrer persönlichen Daten.',
          keywords: 'datenschutz, privacy policy, DSGVO, cookie richtlinien, eu data act'
        },
        vehicleDetail: {
          title: 'Fahrzeugdetails - Transporter | Autogalerie Reutlingen',
          description: 'Detaillierte Informationen und technische Daten zu unserem Transporter. Jetzt buchen und sofort losfahren.',
          keywords: 'fahrzeugdetails, transporter spezifikationen, van details, technische daten'
        },
        booking: {
          title: 'Buchungsformular | Autogalerie Reutlingen',
          description: 'Füllen Sie unser Buchungsformular aus und sichern Sie sich Ihren Transporter.',
          keywords: 'buchungsformular, reservierung, transporter anfrage'
        }
      };

      const pageData = metaDescriptions[currentPage] || metaDescriptions.home;
      
      // Title aktualisieren
      document.title = pageData.title;
      
      // Meta Description aktualisieren
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', pageData.description);
      
      // Meta Keywords aktualisieren
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.setAttribute('name', 'keywords');
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.setAttribute('content', pageData.keywords);

      // Open Graph Tags für Social Media
      let ogTitle = document.querySelector('meta[property="og:title"]');
      if (!ogTitle) {
        ogTitle = document.createElement('meta');
        ogTitle.setAttribute('property', 'og:title');
        document.head.appendChild(ogTitle);
      }
      ogTitle.setAttribute('content', pageData.title);

      let ogDescription = document.querySelector('meta[property="og:description"]');
      if (!ogDescription) {
        ogDescription = document.createElement('meta');
        ogDescription.setAttribute('property', 'og:description');
        document.head.appendChild(ogDescription);
      }
      ogDescription.setAttribute('content', pageData.description);

      let ogType = document.querySelector('meta[property="og:type"]');
      if (!ogType) {
        ogType = document.createElement('meta');
        ogType.setAttribute('property', 'og:type');
        document.head.appendChild(ogType);
      }
      ogType.setAttribute('content', 'website');

      // Canonical URL
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      const baseUrl = window.location.origin;
      canonical.setAttribute('href', `${baseUrl}${currentPage === 'home' ? '' : `/${currentPage}`}`);
    };

    updateMetaTags();
  }, [currentPage]);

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
      <SpeedInsights />
    </div>
  );
}
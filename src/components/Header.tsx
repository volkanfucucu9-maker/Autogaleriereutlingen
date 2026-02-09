import { Phone, Mail, Menu } from 'lucide-react';
import { useState } from 'react';
import logo from 'figma:asset/c68a17cea67a8dd42822d930fab21fc3cb061486.png';

interface HeaderProps {
  onNavigate: (page: 'home' | 'vehicles' | 'booking' | 'company') => void;
  currentPage: 'home' | 'vehicles' | 'booking' | 'company';
}

export function Header({ onNavigate, currentPage }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="w-full px-4 sm:px-6 lg:px-12">
          <div className="flex justify-between items-center py-4">
            {/* Logo - Left */}
            <div className="flex items-center flex-shrink-0 cursor-pointer" onClick={() => onNavigate('home')}>
              <img src={logo} alt="Autogalerie Reutlingen" className="h-12 w-auto" />
            </div>

            {/* Desktop Navigation - Center */}
            <nav className="hidden md:flex items-center gap-8 flex-1 justify-center">
              <button 
                onClick={() => onNavigate('vehicles')}
                className={`transition-colors ${currentPage === 'vehicles' ? 'text-red-700' : 'text-gray-700 hover:text-red-700'}`}
              >
                Unsere Flotte
              </button>
              <a 
                href="#about" 
                onClick={(e) => {
                  if (currentPage !== 'home') {
                    e.preventDefault();
                    onNavigate('home');
                    setTimeout(() => {
                      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  } else {
                    e.preventDefault();
                    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="text-gray-700 hover:text-red-700 transition-colors"
              >
                Über Uns
              </a>
              <a 
                href="#features" 
                onClick={(e) => {
                  if (currentPage !== 'home') {
                    e.preventDefault();
                    onNavigate('home');
                    setTimeout(() => {
                      document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  } else {
                    e.preventDefault();
                    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="text-gray-700 hover:text-red-700 transition-colors"
              >
                Vorteile
              </a>
              <button 
                onClick={() => {
                  onNavigate('company');
                  setIsMenuOpen(false);
                }}
                className="text-gray-700 hover:text-red-700 transition-colors text-left"
              >
                Buchung
              </button>
            </nav>

            {/* Contact & Login - Right */}
            <div className="hidden md:flex items-center gap-4 flex-shrink-0">
              <a href="tel:+4971217538368" className="flex items-center gap-2 text-gray-700">
                <Phone className="w-4 h-4" />
                <span>07121 7538368</span>
              </a>
              <a 
                href="https://home.mobile.de/AUTOGALERIEREUTLINGEN?utm_source=google&utm_medium=cpc&utm_campaign=PS%3EDE%3ECars%3ECore%3EDSA%3EHome__n-ps-go-d-c-a-a&utm_content=533637550684&utm_term=&gad_source=1&gad_campaignid=13897922139&gbraid=0AAAAAD230MyguUN8BABhAI_6VMDKMmds3&gclid=CjwKCAiAqKbMBhBmEiwAZ3UboOwySdnUVLi-yQVxUS9RS9cOHM7Qr5eapIjzJLv4iQZPrMyyBV9W0RoCNnoQAvD_BwE"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-all shadow-md hover:shadow-lg font-medium"
              >
                Mobile.de
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <nav className="md:hidden py-4 border-t border-gray-200">
              <div className="flex flex-col gap-4">
                <button 
                  onClick={() => {
                    onNavigate('vehicles');
                    setIsMenuOpen(false);
                  }}
                  className="text-gray-700 hover:text-red-700 transition-colors text-left"
                >
                  Unsere Flotte
                </button>
                <a 
                  href="#about" 
                  onClick={(e) => {
                    if (currentPage !== 'home') {
                      e.preventDefault();
                      onNavigate('home');
                      setTimeout(() => {
                        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    } else {
                      e.preventDefault();
                      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                    }
                    setIsMenuOpen(false);
                  }}
                  className="text-gray-700 hover:text-red-700 transition-colors"
                >
                  Über Uns
                </a>
                <a 
                  href="#features" 
                  onClick={(e) => {
                    if (currentPage !== 'home') {
                      e.preventDefault();
                      onNavigate('home');
                      setTimeout(() => {
                        document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    } else {
                      e.preventDefault();
                      document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                    }
                    setIsMenuOpen(false);
                  }}
                  className="text-gray-700 hover:text-red-700 transition-colors"
                >
                  Vorteile
                </a>
                <button 
                  onClick={() => {
                    onNavigate('company');
                    setIsMenuOpen(false);
                  }}
                  className="text-gray-700 hover:text-red-700 transition-colors text-left"
                >
                  Buchung
                </button>
                <a href="tel:+4971217538368" className="flex items-center gap-2 text-gray-700">
                  <Phone className="w-4 h-4" />
                  <span>07121 7538368</span>
                </a>
                <a 
                  href="https://home.mobile.de/AUTOGALERIEREUTLINGEN?utm_source=google&utm_medium=cpc&utm_campaign=PS%3EDE%3ECars%3ECore%3EDSA%3EHome__n-ps-go-d-c-a-a&utm_content=533637550684&utm_term=&gad_source=1&gad_campaignid=13897922139&gbraid=0AAAAAD230MyguUN8BABhAI_6VMDKMmds3&gclid=CjwKCAiAqKbMBhBmEiwAZ3UboOwySdnUVLi-yQVxUS9RS9cOHM7Qr5eapIjzJLv4iQZPrMyyBV9W0RoCNnoQAvD_BwE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-all shadow-md hover:shadow-lg font-medium"
                >
                  Mobile.de
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
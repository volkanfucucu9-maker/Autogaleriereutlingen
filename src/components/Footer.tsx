import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import logo from 'figma:asset/7fdae51493a63c3b263c386b5e6af7f8ee08f5a2.png';

interface FooterProps {
  onNavigate?: (page: 'company' | 'privacy') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="text-white py-16" style={{ backgroundColor: '#2a2d2e' }}>
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="grid md:grid-cols-[1fr_2fr] gap-16 mb-12">
          {/* Logo & Description */}
          <div className="space-y-4">
            <img src={logo} alt="Autogalerie Reutlingen" className="h-20 md:h-24 w-auto" />
            <p className="text-gray-400 leading-relaxed max-w-sm">
              Ihr zuverlässiger Partner für Transporter-Vermietung in Reutlingen.
            </p>
          </div>

          {/* Navigation, Legal, Contact - Grouped together */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Navigation */}
            <div>
              <h4 className="text-white mb-6">Navigation</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <button 
                    onClick={() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-red-500 transition-colors inline-block text-left"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <a href="#fleet" className="hover:text-red-500 transition-colors inline-block">
                    Unsere Flotte
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-red-500 transition-colors inline-block">
                    Über Uns
                  </a>
                </li>
                <li>
                  <a href="#advantages" className="hover:text-red-500 transition-colors inline-block">
                    Vorteile
                  </a>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate?.('company')}
                    className="hover:text-red-500 transition-colors inline-block text-left"
                  >
                    Buchung
                  </button>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-white mb-6">Rechtliches</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <a href="#" className="hover:text-red-500 transition-colors inline-block">
                    Impressum
                  </a>
                </li>
                <li>
                  <button 
                    onClick={() => onNavigate?.('privacy')}
                    className="hover:text-red-500 transition-colors inline-block text-left"
                  >
                    Datenschutz
                  </button>
                </li>
                <li>
                  <a href="#" className="hover:text-red-500 transition-colors inline-block">
                    AGB
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-red-500 transition-colors inline-block">
                    Widerrufsrecht
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white mb-6">Kontakt</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-red-500" />
                  <span className="leading-relaxed">
                    Stuttgarter Str. 39/1<br />
                    72766 Reutlingen
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-red-500" />
                  <a href="tel:+4971217538368" className="hover:text-red-500 transition-colors">
                    07121 7538368
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-red-500" />
                  <a href="mailto:info@ag-rt.de" className="hover:text-red-500 transition-colors">
                    info@ag-rt.de
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2025 Autogalerie Reutlingen. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
}
import { ArrowRight } from 'lucide-react';
import heroBackground from 'figma:asset/8cc8e66e5455e551a8697006298f47eafd0c70c7.png';

interface HeroProps {
  onNavigate?: () => void;
  onViewFleet?: () => void;
}

export function Hero({ onNavigate, onViewFleet }: HeroProps) {
  return (
    <section className="relative text-white py-32 lg:py-96 overflow-hidden bg-gray-900">
      <div 
        className="absolute inset-0"
        style={{ 
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
      </div>
      
      {/* Siyah gradient overlay */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      <div className="relative w-full px-4 sm:px-6 lg:px-12">
        <div className="max-w-2xl">
          <div className="space-y-6">
            <h2 className="text-white drop-shadow-lg">
              Transporter mieten in Reutlingen
            </h2>
            <p className="text-xl text-white drop-shadow-lg">
              Flexible Vermietung für Business und Privatpersonen. Von Kleintransportern bis zu großen Cargo-Vans – wir haben das passende Fahrzeug für Ihre Bedürfnisse.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => onNavigate?.()}
                className="inline-flex items-center gap-2 bg-[#af2b25] text-white px-8 py-4 rounded-lg hover:bg-[#8f2319] transition-all shadow-lg hover:shadow-xl font-semibold text-lg hover:scale-105"
              >
                Jetzt buchen
                <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => onViewFleet?.()}
                className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white/10 transition-colors font-medium"
              >
                Unsere Flotte
              </button>
            </div>
            <div className="flex flex-wrap gap-8 pt-4">
              <div>
                <p className="text-white/90 drop-shadow-lg">Ab</p>
                <p className="text-white drop-shadow-lg">€49 / Tag</p>
              </div>
              <div>
                <p className="text-white/90 drop-shadow-lg">Fahrzeuge</p>
                <p className="text-white drop-shadow-lg">15+ Transporter</p>
              </div>
              <div>
                <p className="text-white/90 drop-shadow-lg">Verfügbarkeit</p>
                <p className="text-white drop-shadow-lg">24/7 Service</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
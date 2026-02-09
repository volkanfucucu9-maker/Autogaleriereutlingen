import { Truck, Clock, Shield } from 'lucide-react';
import vanImage from 'figma:asset/6db94d7faab52178cd4ad5936594117b538cfec2.png';
import mobileImage1 from 'figma:asset/8faae37093bfad09f02bd5e1076c03f791adc00a.png';
import mobileImage2 from 'figma:asset/9bdf1c4e82f24f5624dc35cfc57e47cad395693d.png';

const features = [
  {
    icon: Truck,
    title: 'Große Auswahl. Maximale Flexibilität.',
    description: 'Über 100 Mietfahrzeuge für Ihr Unternehmen'
  },
  {
    icon: Clock,
    title: 'Flexibel mieten',
    description: 'Für Arbeit und Transport'
  },
  {
    icon: Shield,
    title: 'Ohne Stress',
    description: 'Klare Preise, persönlicher Service'
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        {/* Araç Görseli - Desktop: Mevcut görsel, Mobile: İki yeni görsel */}
        <div className="mb-12">
          {/* Desktop - Mevcut görsel */}
          <img 
            src={vanImage}
            alt="Autogalerie Reutlingen Van - Bereit Loszufahren" 
            className="hidden md:block w-full h-auto rounded-2xl shadow-2xl"
          />
          
          {/* Mobile - İki görsel alt alta */}
          <div className="md:hidden space-y-6">
            <img 
              src={mobileImage1}
              alt="Bereit Loszufahren?" 
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
            <img 
              src={mobileImage2}
              alt="Ihre Sicherheit auf der Straße" 
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
          </div>
        </div>

        {/* 3 Column Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index} 
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 text-center hover:shadow-md transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-50 rounded-full mb-6">
                  <Icon className="w-8 h-8 text-red-700" />
                </div>
                <h3 className="text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
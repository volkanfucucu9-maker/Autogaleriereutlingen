import { Clock, Shield, ThumbsUp, Wrench, CreditCard, MapPin } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: 'Flexible Mietdauer',
    description: 'Von einem Tag bis zu mehreren Monaten – Sie entscheiden über die Mietdauer.'
  },
  {
    icon: Shield,
    title: 'Vollkasko-Versicherung',
    description: 'Alle Fahrzeuge sind vollversichert für Ihre Sicherheit und Sorgenfreiheit.'
  },
  {
    icon: ThumbsUp,
    title: 'Gepflegte Fahrzeuge',
    description: 'Regelmäßig gewartete und gereinigte Transporter in Top-Zustand.'
  },
  {
    icon: Wrench,
    title: '24/7 Notfall-Service',
    description: 'Rund um die Uhr Unterstützung bei Pannen oder Fragen.'
  },
  {
    icon: CreditCard,
    title: 'Transparente Preise',
    description: 'Keine versteckten Kosten – Sie zahlen nur, was Sie sehen.'
  },
  {
    icon: MapPin,
    title: 'Zentrale Lage',
    description: 'Einfach erreichbar in Reutlingen mit guter Verkehrsanbindung.'
  }
];

export function Features() {
  return (
    <section id="advantages" className="py-24 bg-gray-50">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="group">
              <div className="mb-6">
                <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center group-hover:bg-red-700 transition-all duration-300">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
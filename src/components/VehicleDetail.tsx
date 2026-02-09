import { ArrowLeft, Users, Package, Gauge, Check, X, Shield, Clock, MapPin, Star, ChevronRight, Fuel, Settings } from 'lucide-react';
import { Vehicle, vehicles } from '../data/vehicles';

interface VehicleDetailProps {
  vehicleId: number;
  onBack: () => void;
  onBookNow: () => void;
  onViewDetail: (id: number) => void;
}

export function VehicleDetail({ vehicleId, onBack, onBookNow, onViewDetail }: VehicleDetailProps) {
  const vehicle = vehicles.find(v => v.id === vehicleId);
  
  if (!vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-gray-900 mb-4">Fahrzeug nicht gefunden</h2>
          <button 
            onClick={onBack}
            className="text-red-700 hover:text-red-800"
          >
            Zurück zur Übersicht
          </button>
        </div>
      </div>
    );
  }

  // Smart recommendation system based on similarity
  const getSimilarVehicles = () => {
    // Categorize vehicles by cargo capacity
    const getCategory = (capacity: string) => {
      const num = parseFloat(capacity);
      if (num <= 6) return 'small'; // 5-6 m³
      if (num <= 14) return 'large'; // 10-14 m³
      return 'extra-large'; // 38-40 m³
    };

    const currentCategory = getCategory(vehicle.cargoCapacity);
    const currentPrice = vehicle.pricePerDay;
    
    // Score each vehicle based on similarity
    const scoredVehicles = vehicles
      .filter(v => v.id !== vehicleId)
      .map(v => {
        let score = 0;
        
        // Same category gets highest priority (50 points)
        if (getCategory(v.cargoCapacity) === currentCategory) {
          score += 50;
        }
        
        // Similar transmission (30 points)
        if (v.transmission === vehicle.transmission) {
          score += 30;
        }
        
        // Similar price range (20 points - inverse of price difference)
        const priceDiff = Math.abs(v.pricePerDay - currentPrice);
        score += Math.max(0, 20 - priceDiff);
        
        return { vehicle: v, score };
      });
    
    // Sort by score and return top 3
    return scoredVehicles
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(item => item.vehicle);
  };

  const similarVehicles = getSimilarVehicles();

  const includedFeatures = [
    'Unbegrenzte Kilometer',
    'Vollkaskoversicherung',
    'Haftpflichtversicherung',
    'Pannenhilfe 24/7',
    'Kostenlose Stornierung bis 24h',
    'Keine versteckten Kosten',
  ];

  const fordCustomEquipment = [
    'Klimaanlage',
    'Radio / Bluetooth',
    'Elektrische Fensterheber',
    'Servolenkung',
  ];

  const allIncludedFeatures = vehicle.id === 8 
    ? [...includedFeatures, ...fordCustomEquipment]
    : [...includedFeatures, 'Klimaanlage', 'Radio & Bluetooth'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="w-full px-4 sm:px-6 lg:px-12 py-4">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Zurück zur Fahrzeugübersicht</span>
          </button>
          
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-gray-900 mb-2">{vehicle.name}</h1>
              <p className="text-gray-600">{vehicle.subtitle}</p>
            </div>
            <button 
              onClick={onBookNow}
              className="bg-red-700 text-white px-8 py-3 rounded-lg hover:bg-red-800 transition-colors"
            >
              Jetzt buchen
            </button>
          </div>
        </div>
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-12 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Vehicle Image */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200">
              <div className="aspect-[16/9] bg-gradient-to-br from-gray-100 to-gray-200">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Quick Specs */}
              <div className="p-6 grid grid-cols-3 gap-4 border-t border-gray-200">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Users className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                  <p className="text-gray-900 mb-1">{vehicle.seats} Sitze</p>
                  <p className="text-sm text-gray-500">Sitzplätze</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Package className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                  <p className="text-gray-900 mb-1">{vehicle.cargoCapacity}</p>
                  <p className="text-sm text-gray-500">Laderaum</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Gauge className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                  <p className="text-gray-900 mb-1">{vehicle.payload}</p>
                  <p className="text-sm text-gray-500">Nutzlast</p>
                </div>
              </div>
            </div>

            {/* Included Features */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
              <h2 className="text-gray-900 mb-6">Im Preis inbegriffen</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {allIncludedFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-green-600" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technische Daten - Only for specific vehicles */}
            {vehicle.id === 9 ? (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
                <h2 className="text-gray-900 mb-6">Technische Daten</h2>
                <div className="space-y-4">
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Zulässiges Gesamtgewicht</span>
                    <span className="text-gray-900 text-right">7.490 kg</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Leergewicht</span>
                    <span className="text-gray-900 text-right">4.665 kg</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Geschätzte Nutzlast</span>
                    <span className="text-gray-900 text-right">ca. 2.800 kg</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Aufbau</span>
                    <span className="text-gray-900 text-right">Geschlossener Kasten (Koffer)</span>
                  </div>
                  <div className="flex items-start justify-between py-3">
                    <span className="text-gray-600">Einsatzbereich</span>
                    <span className="text-gray-900 text-right">Professioneller Gütertransport</span>
                  </div>
                </div>
              </div>
            ) : vehicle.id === 10 ? (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
                <h2 className="text-gray-900 mb-6">Technische Daten</h2>
                <div className="space-y-4">
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Zulässiges Gesamtgewicht</span>
                    <span className="text-gray-900 text-right">3.500 kg</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Leergewicht</span>
                    <span className="text-gray-900 text-right">ca. 2.460 kg</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Geschätzte Nutzlast</span>
                    <span className="text-gray-900 text-right">ca. 1.000 kg</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Aufbau</span>
                    <span className="text-gray-900 text-right">Geschlossener Kasten</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Fahrzeugklasse</span>
                    <span className="text-gray-900 text-right">3,5 t Transporter</span>
                  </div>
                  <div className="flex items-start justify-between py-3">
                    <span className="text-gray-600">Einsatzbereich</span>
                    <span className="text-gray-900 text-right">Umzüge & gewerblicher Transport</span>
                  </div>
                </div>
              </div>
            ) : vehicle.id === 11 ? (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
                <h2 className="text-gray-900 mb-6">Technische Daten</h2>
                <div className="space-y-4">
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Zulässiges Gesamtgewicht</span>
                    <span className="text-gray-900 text-right">3.500 kg</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Leergewicht</span>
                    <span className="text-gray-900 text-right">ca. 2.547 kg</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Geschätzte Nutzlast</span>
                    <span className="text-gray-900 text-right">ca. 950–1.000 kg</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Aufbau</span>
                    <span className="text-gray-900 text-right">Geschlossener Kasten (Van)</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Fahrzeugklasse</span>
                    <span className="text-gray-900 text-right">3,5 t Transporter</span>
                  </div>
                  <div className="flex items-start justify-between py-3">
                    <span className="text-gray-600">Einsatzbereich</span>
                    <span className="text-gray-900 text-right">Umzüge & gewerblicher Transport</span>
                  </div>
                </div>
              </div>
            ) : vehicle.id === 8 ? (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
                <h2 className="text-gray-900 mb-6">Technische Daten</h2>
                <div className="space-y-4">
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Marke / Modell</span>
                    <span className="text-gray-900 text-right">Ford Transit Custom</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Fahrzeugtyp</span>
                    <span className="text-gray-900 text-right">Kastenwagen (Geschlossener Laderaum)</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Kraftstoff</span>
                    <span className="text-gray-900 text-right">Diesel</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Getriebe</span>
                    <span className="text-gray-900 text-right">Manuell</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Sitzplätze</span>
                    <span className="text-gray-900 text-right">3</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Emissionsklasse</span>
                    <span className="text-gray-900 text-right">Euro 6</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Fahrzeugklasse</span>
                    <span className="text-gray-900 text-right">N1 – Leichtes Nutzfahrzeug</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Erstzulassung</span>
                    <span className="text-gray-900 text-right">23.09.2016</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Motorkapazität</span>
                    <span className="text-gray-900 text-right">2.0 TDCi</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Motorleistung</span>
                    <span className="text-gray-900 text-right">ca. 105 PS</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Antrieb</span>
                    <span className="text-gray-900 text-right">Frontantrieb</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Ladevolumen</span>
                    <span className="text-gray-900 text-right">ca. 6–8 m³</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Maximale Nutzlast</span>
                    <span className="text-gray-900 text-right">ca. 900–1.000 kg</span>
                  </div>
                  <div className="flex items-start justify-between py-3">
                    <span className="text-gray-600">Zul. Gesamtgewicht</span>
                    <span className="text-gray-900 text-right">ca. 3.140 kg</span>
                  </div>
                </div>
              </div>
            ) : vehicle.id === 15 ? (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
                <h2 className="text-gray-900 mb-6">Technische Daten</h2>
                <div className="space-y-4">
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Zulässiges Gesamtgewicht</span>
                    <span className="text-gray-900 text-right">3.500 kg</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Leergewicht</span>
                    <span className="text-gray-900 text-right">ca. 2.400 kg</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Geschätzte Nutzlast</span>
                    <span className="text-gray-900 text-right">ca. 1.100 kg</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Aufbau</span>
                    <span className="text-gray-900 text-right">Geschlossener Kasten (Van)</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Fahrzeugklasse</span>
                    <span className="text-gray-900 text-right">3,5 t Transporter</span>
                  </div>
                  <div className="flex items-start justify-between py-3">
                    <span className="text-gray-600">Einsatzbereich</span>
                    <span className="text-gray-900 text-right">Umzüge & gewerblicher Transport</span>
                  </div>
                </div>
              </div>
            ) : vehicle.id === 16 ? (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
                <h2 className="text-gray-900 mb-6">Technische Daten</h2>
                <div className="space-y-4">
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Marke / Modell</span>
                    <span className="text-gray-900 text-right">Opel Vivaro</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Fahrzeugtyp</span>
                    <span className="text-gray-900 text-right">Kastenwagen (Geschlossener Laderaum)</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Kraftstoff</span>
                    <span className="text-gray-900 text-right">Diesel</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Getriebe</span>
                    <span className="text-gray-900 text-right">Manuell</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Sitzplätze</span>
                    <span className="text-gray-900 text-right">3</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Emissionsklasse</span>
                    <span className="text-gray-900 text-right">Euro 6</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Ladevolumen</span>
                    <span className="text-gray-900 text-right">ca. 5–6 m³</span>
                  </div>
                  <div className="flex items-start justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Maximale Nutzlast</span>
                    <span className="text-gray-900 text-right">ca. 950 kg</span>
                  </div>
                  <div className="flex items-start justify-between py-3">
                    <span className="text-gray-600">Fahrzeugklasse</span>
                    <span className="text-gray-900 text-right">N1 – Leichtes Nutzfahrzeug</span>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Similar Vehicles */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
              <h2 className="text-gray-900 mb-6">Ähnliche Fahrzeuge</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {similarVehicles.map((similar) => (
                  <div 
                    key={similar.id} 
                    onClick={() => onViewDetail(similar.id)}
                    className="border border-gray-200 rounded-xl overflow-hidden hover:border-red-700 transition-colors cursor-pointer"
                  >
                    <div className="aspect-[4/3] bg-gray-100">
                      <img 
                        src={similar.image} 
                        alt={similar.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-gray-900 text-sm mb-2">{similar.name}</h3>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{similar.seats} Sitze</span>
                        <span>{similar.cargoCapacity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Trust Badges */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-gray-900 mb-4">Ihre Vorteile</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-900 text-sm mb-1">Vollkasko-Schutz</p>
                      <p className="text-xs text-gray-500">Rundum abgesichert</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-900 text-sm mb-1">24/7 Service</p>
                      <p className="text-xs text-gray-500">Immer für Sie da</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-900 text-sm mb-1">Flexible Abholung</p>
                      <p className="text-xs text-gray-500">Reutlingen & Umgebung</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-900 text-sm mb-1">Top bewertet</p>
                      <p className="text-xs text-gray-500">4.8 von 5 Sternen</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Booking CTA */}
              <div className="bg-gradient-to-br from-red-700 to-red-800 rounded-2xl p-6 text-white shadow-lg">
                <h3 className="mb-2">Sofort verfügbar</h3>
                <p className="text-red-100 text-sm mb-6">
                  Buchen Sie jetzt und sichern Sie sich dieses Fahrzeug zum besten Preis.
                </p>
                <button 
                  onClick={onBookNow}
                  className="w-full bg-white text-red-700 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                >
                  <span>Zur Buchung</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <p className="text-xs text-red-100 mt-4 text-center">
                  Kostenlose Stornierung bis 24h vor Abholung
                </p>
              </div>

              {/* Contact */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-gray-900 mb-4">Haben Sie Fragen?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Unser Team steht Ihnen gerne zur Verfügung.
                </p>
                <div className="space-y-2 text-sm">
                  <p className="text-gray-700">
                    <strong>Telefon:</strong> +49 7121 334455
                  </p>
                  <p className="text-gray-700">
                    <strong>Email:</strong> info@ag-rt.de
                  </p>
                  <p className="text-gray-700">
                    <strong>Öffnungszeiten:</strong> Mo-Fr 8-18 Uhr
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
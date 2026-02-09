import { Users, Package, Gauge, Zap, ChevronDown, Check, Shield, Star, TrendingDown } from 'lucide-react';
import { useState } from 'react';
import { vehicles } from '../data/vehicles';

interface VehicleListProps {
  onViewDetail: (vehicleId: number) => void;
  onBookNow: () => void;
}

export function VehicleList({ onViewDetail, onBookNow }: VehicleListProps) {
  const [sortBy, setSortBy] = useState('price');
  const [showFilters, setShowFilters] = useState(false);
  const [filterElectric, setFilterElectric] = useState(false);
  const [filterAutomatic, setFilterAutomatic] = useState(false);
  const [filterManual, setFilterManual] = useState(false);

  const filteredVehicles = vehicles
    .filter(v => !filterElectric || v.isElectric)
    .filter(v => !filterAutomatic || v.transmission === 'Automatik')
    .filter(v => !filterManual || v.transmission === 'Manuell')
    .sort((a, b) => {
      if (sortBy === 'price') return a.pricePerDay - b.pricePerDay;
      return 0;
    });

  return (
    <section className="py-16 bg-gray-50 min-h-screen">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-gray-900 mb-4">Welchen Transporter möchten Sie fahren?</h1>
          <p className="text-xl text-gray-600 mb-8">
            {filteredVehicles.length} Fahrzeuge verfügbar • Kostenlose Stornierung bis 24h vor Abholung
          </p>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200">
              <Check className="w-5 h-5 text-green-600" />
              <span className="text-sm text-gray-700">Alle Kilometer inklusive</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200">
              <Shield className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-gray-700">Vollkasko-Schutz</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="text-sm text-gray-700">Top bewertet</span>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap gap-4 items-center">
            <button 
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
              onClick={() => setSortBy(sortBy === 'price' ? 'name' : 'price')}
            >
              <TrendingDown className="w-4 h-4" />
              <span>Niedrigster Preis</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            <button 
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
              onClick={() => setShowFilters(!showFilters)}
            >
              <span>Weitere Filter</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            <div className="h-6 w-px bg-gray-300"></div>

            <button 
              onClick={() => setFilterAutomatic(!filterAutomatic)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                filterAutomatic 
                  ? 'bg-red-700 text-white' 
                  : 'bg-white border border-gray-300 hover:border-gray-400'
              }`}
            >
              <span>Automatik</span>
            </button>

            <button 
              onClick={() => setFilterManual(!filterManual)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                filterManual 
                  ? 'bg-red-700 text-white' 
                  : 'bg-white border border-gray-300 hover:border-gray-400'
              }`}
            >
              <span>Manuell</span>
            </button>

            <button 
              onClick={() => setFilterElectric(!filterElectric)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                filterElectric 
                  ? 'bg-red-700 text-white' 
                  : 'bg-white border border-gray-300 hover:border-gray-400'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Elektrisch</span>
            </button>
          </div>

          {/* Extended Filters */}
          {showFilters && (
            <div className="mt-4 p-6 bg-white rounded-lg border border-gray-300 shadow-sm">
              <h3 className="text-gray-900 mb-4">Erweiterte Filter</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">Ladekapazität</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option>Alle</option>
                    <option>Bis 10m³</option>
                    <option>10-15m³</option>
                    <option>Über 15m³</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Nutzlast</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option>Alle</option>
                    <option>Bis 800kg</option>
                    <option>800-1200kg</option>
                    <option>Über 1200kg</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Ausstattung</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option>Alle</option>
                    <option>Klimaanlage</option>
                    <option>Navigation</option>
                    <option>Rückfahrkamera</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Vehicle Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map((vehicle) => (
            <div key={vehicle.id} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200 group flex flex-col">
              {/* Image */}
              <div className="aspect-[16/10] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 relative">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {vehicle.isElectric && (
                    <span className="flex items-center gap-1 bg-green-600 text-white px-3 py-1.5 rounded-full text-xs shadow-lg">
                      <Zap className="w-3 h-3" />
                      Elektro
                    </span>
                  )}
                </div>
                
                {/* Included KM */}
                <div className="absolute bottom-4 right-4 bg-white rounded-lg px-3 py-2 shadow-lg">
                  <div className="flex items-center gap-1 text-green-600">
                    <Check className="w-4 h-4" />
                    <span className="text-sm">{vehicle.includedKm} km inkl.</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                {/* Header */}
                <div className="mb-4">
                  <h3 className="text-gray-900 text-lg leading-tight mb-1">{vehicle.name}</h3>
                  <p className="text-sm text-gray-500">{vehicle.subtitle}</p>
                </div>

                {/* Specs */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <Users className="w-5 h-5 text-gray-600 mx-auto mb-1" />
                    <p className="text-sm text-gray-900">{vehicle.seats}</p>
                    <p className="text-xs text-gray-500">Sitze</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <Package className="w-5 h-5 text-gray-600 mx-auto mb-1" />
                    <p className="text-sm text-gray-900">{vehicle.cargoCapacity}</p>
                    <p className="text-xs text-gray-500">Volumen</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <Gauge className="w-5 h-5 text-gray-600 mx-auto mb-1" />
                    <p className="text-sm text-gray-900">{vehicle.payload}</p>
                    <p className="text-xs text-gray-500">Nutzlast</p>
                  </div>
                </div>

                {/* Transmission */}
                <div className="mb-6 flex gap-2">
                  <span className="inline-block text-xs text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full whitespace-nowrap">
                    Manuell
                  </span>
                  <span className="inline-block text-xs text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full whitespace-nowrap">
                    Automatik
                  </span>
                </div>

                {/* CTA */}
                <div className="space-y-2 mt-auto">
                  <button
                    onClick={onBookNow}
                    className="block w-full bg-red-700 text-white text-center px-6 py-3 rounded-lg hover:bg-red-800 transition-colors"
                  >
                    Jetzt buchen
                  </button>
                  <button 
                    className="w-full text-gray-600 text-center px-6 py-2 text-sm hover:text-gray-900 transition-colors"
                    onClick={() => onViewDetail(vehicle.id)}
                  >
                    Fahrzeugdetails ansehen
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredVehicles.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl">
            <p className="text-gray-500 text-xl mb-4">Keine Fahrzeuge gefunden</p>
            <p className="text-gray-400">Bitte ändern Sie Ihre Filterkriterien</p>
          </div>
        )}
      </div>
    </section>
  );
}
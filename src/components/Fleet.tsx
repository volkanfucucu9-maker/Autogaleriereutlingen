import { Users, Package, Gauge, Zap, Check, Shield, Clock } from 'lucide-react';
import { vehicles } from '../data/vehicles';

interface FleetProps {
  onViewAll: () => void;
  onViewDetail: (vehicleId: number) => void;
  onBookNow: () => void;
}

export function Fleet({
  onViewAll,
  onViewDetail,
  onBookNow,
}: FleetProps) {
  return (
    <section id="fleet" className="py-20 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="relative">
          <div 
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory" 
            style={{ 
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {vehicles.map((vehicle) => (
              <div key={vehicle.id} className="flex-none w-[420px] snap-start">
                <div className="bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-200 group flex flex-col" style={{ height: '680px' }}>
                  {/* Image Section */}
                  <div className="aspect-[16/10] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 relative flex-shrink-0">
                    <img 
                      src={vehicle.image} 
                      alt={vehicle.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Top Badges */}
                    {vehicle.isElectric && (
                      <div className="absolute top-4 left-4">
                        <span className="flex items-center gap-1 bg-green-600 text-white px-3 py-1.5 rounded-full text-xs shadow-lg">
                          <Zap className="w-3 h-3" />
                          Elektro
                        </span>
                      </div>
                    )}
                    
                    {/* Included KM Badge */}
                    <div className="absolute bottom-4 right-4 bg-white rounded-lg px-3 py-2 shadow-lg">
                      <div className="flex items-center gap-1 text-green-600">
                        <Check className="w-4 h-4" />
                        <span className="text-sm">{vehicle.includedKm} km inkl.</span>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6 flex-1 flex flex-col">
                    {/* Title */}
                    <div className="mb-4 min-h-[60px] flex flex-col justify-start">
                      <h3 className="text-gray-900 text-lg mb-1 leading-tight">
                        {vehicle.name}
                      </h3>
                      <p className="text-gray-500 text-sm">
                        oder ähnlich
                      </p>
                    </div>

                    {/* Features */}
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

                    {/* Spacer to push content to bottom */}
                    <div className="flex-1"></div>

                    {/* Transmission Badge */}
                    <div className="mb-4 flex gap-2">
                      <span className="inline-block text-xs text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full whitespace-nowrap">
                        Manuell
                      </span>
                      <span className="inline-block text-xs text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full whitespace-nowrap">
                        Automatik
                      </span>
                    </div>

                    {/* CTA */}
                    <div className="space-y-2">
                      <button 
                        onClick={() => onViewDetail(vehicle.id)}
                        className="block w-full bg-red-700 text-white text-center px-6 py-3 rounded-lg hover:bg-red-800 transition-colors"
                      >
                        Fahrzeug ansehen
                      </button>
                      <button 
                        onClick={onBookNow}
                        className="block w-full text-gray-600 text-center px-6 py-2 text-sm hover:text-gray-900 transition-colors"
                      >
                        Direkt buchen
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8 space-y-4">
          <p className="text-gray-500 text-sm">← Scrollen Sie, um alle Fahrzeuge anzuzeigen →</p>
          <button
            onClick={onViewAll}
            className="inline-block bg-red-700 text-white px-8 py-3 rounded-lg hover:bg-red-800 transition-colors"
          >
            Alle Fahrzeuge ansehen
          </button>
        </div>
      </div>
    </section>
  );
}
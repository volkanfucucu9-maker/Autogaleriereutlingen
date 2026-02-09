import { Users, Package, Truck } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const vans = [
  {
    id: 1,
    name: 'Compact Cargo Van',
    category: 'Small Moves',
    image: 'https://images.unsplash.com/photo-1742858492775-8f58f645aa12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMGNhcmdvJTIwdmFufGVufDF8fHx8MTc2NjEzNTU3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    seats: 2,
    cargo: '3.5m³',
    price: '49',
    features: ['Easy to drive', 'Fuel efficient', 'Perfect for city use']
  },
  {
    id: 2,
    name: 'Mid-Size Van',
    category: 'Standard',
    image: 'https://images.unsplash.com/photo-1764447629024-ca654bb7dc87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMHZhbiUyMHNpZGV8ZW58MXx8fHwxNzY2MTM1NTczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    seats: 3,
    cargo: '6m³',
    price: '69',
    features: ['Spacious interior', 'Great value', 'Versatile use']
  },
  {
    id: 3,
    name: 'Large Moving Truck',
    category: 'Premium',
    image: 'https://images.unsplash.com/photo-1764743259058-a27178710a09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb21tZXJjaWFsJTIwdmFufGVufDF8fHx8MTc2NjEzNTU3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    seats: 3,
    cargo: '12m³',
    price: '99',
    features: ['Maximum capacity', 'Loading ramp', 'Professional grade']
  }
];

export function VanFleet() {
  return (
    <section id="fleet" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">Our Van Fleet</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from our diverse fleet of well-maintained vans and trucks. All vehicles are regularly serviced and ready for your journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {vans.map((van) => (
            <div key={van.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-64">
                <ImageWithFallback
                  src={van.image}
                  alt={van.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm">
                  {van.category}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl mb-3">{van.name}</h3>

                <div className="flex gap-6 mb-4 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Users className="size-5" />
                    <span>{van.seats} seats</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Package className="size-5" />
                    <span>{van.cargo}</span>
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {van.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                      <div className="w-1.5 h-1.5 bg-orange-600 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex items-end justify-between border-t pt-4">
                  <div>
                    <div className="text-gray-600 text-sm">From</div>
                    <div className="text-3xl text-orange-600">
                      €{van.price}
                      <span className="text-lg text-gray-600">/day</span>
                    </div>
                  </div>
                  <button className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

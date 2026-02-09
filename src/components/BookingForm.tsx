import { useState } from 'react';
import { Calendar, MapPin, User, Mail, Phone, Check } from 'lucide-react';

export function BookingForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vanType: '',
    pickupDate: '',
    returnDate: '',
    location: 'Reutlingen Hauptstandort',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="booking" className="py-20 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-gray-900 mb-4">Jetzt Transporter buchen</h2>
          <p className="text-xl text-gray-600">
            Füllen Sie das Formular aus und wir melden uns schnellstmöglich bei Ihnen
          </p>
        </div>

        {isSubmitted ? (
          <div className="bg-green-50 border-2 border-green-500 rounded-xl p-8 text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-gray-900 mb-2">Anfrage erfolgreich gesendet!</h3>
            <p className="text-gray-600">
              Vielen Dank für Ihre Anfrage. Wir werden uns innerhalb von 24 Stunden bei Ihnen melden.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none"
                  placeholder="Max Mustermann"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  <Mail className="w-4 h-4 inline mr-2" />
                  E-Mail *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none"
                  placeholder="max@beispiel.de"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Telefon *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none"
                  placeholder="+49 123 456789"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Transporter-Typ *
                </label>
                <select
                  name="vanType"
                  required
                  value={formData.vanType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none"
                >
                  <option value="">Bitte wählen</option>
                  <option value="klein">Kleintransporter (4.6 m³)</option>
                  <option value="mittel">Mittlerer Transporter (8.0 m³)</option>
                  <option value="gross">Großer Transporter (12.0 m³)</option>
                  <option value="personen">Personen-Transporter (9 Sitze)</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Abholdatum *
                </label>
                <input
                  type="date"
                  name="pickupDate"
                  required
                  value={formData.pickupDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Rückgabedatum *
                </label>
                <input
                  type="date"
                  name="returnDate"
                  required
                  value={formData.returnDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">
                <MapPin className="w-4 h-4 inline mr-2" />
                Abholort
              </label>
              <select
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none"
              >
                <option value="Reutlingen Hauptstandort">Reutlingen Hauptstandort</option>
                <option value="Reutlingen Nord">Reutlingen Nord</option>
                <option value="Tübingen">Tübingen (Partnerstandort)</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">
                Nachricht (optional)
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none resize-none"
                placeholder="Zusätzliche Wünsche oder Anmerkungen..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-700 text-white px-8 py-4 rounded-lg hover:bg-red-800 transition-colors"
            >
              Anfrage absenden
            </button>

            <p className="text-sm text-gray-500 text-center">
              Mit dem Absenden stimmen Sie unserer Datenschutzerklärung zu.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
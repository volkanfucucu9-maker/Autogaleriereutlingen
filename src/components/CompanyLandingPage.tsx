import { useState } from 'react';
import heroImage from 'figma:asset/a664d575e93267248c99df265bd49ccb5b4c8993.png';
import logo from 'figma:asset/c68a17cea67a8dd42822d930fab21fc3cb061486.png';
import { toast } from 'sonner@2.0.3';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface CompanyLandingPageProps {
  onBack: () => void;
}

export function CompanyLandingPage({ onBack }: CompanyLandingPageProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    // Step 1: Company Details
    country: 'DE',
    companyName: '',
    street: '',
    zipCode: '',
    city: '',
    state: '',
    taxId: '',
    // Step 2: Personal Details
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    position: '',
    // Step 3: Rental Details
    vehicleType: '',
    rentalDuration: '',
    startDate: '',
    additionalNotes: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Reset state/canton when country changes
    if (name === 'country') {
      setFormData({
        ...formData,
        [name]: value,
        state: '' // Reset state when country changes
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const getStateLabel = () => {
    switch (formData.country) {
      case 'CH':
        return 'Kanton';
      case 'AT':
        return 'Bundesland';
      case 'DE':
      default:
        return 'Bundesland';
    }
  };

  const getStateOptions = () => {
    switch (formData.country) {
      case 'DE':
        return [
          { value: '', label: 'Bitte wählen' },
          { value: 'BW', label: 'Baden-Württemberg' },
          { value: 'BY', label: 'Bayern' },
          { value: 'BE', label: 'Berlin' },
          { value: 'BB', label: 'Brandenburg' },
          { value: 'HB', label: 'Bremen' },
          { value: 'HH', label: 'Hamburg' },
          { value: 'HE', label: 'Hessen' },
          { value: 'MV', label: 'Mecklenburg-Vorpommern' },
          { value: 'NI', label: 'Niedersachsen' },
          { value: 'NW', label: 'Nordrhein-Westfalen' },
          { value: 'RP', label: 'Rheinland-Pfalz' },
          { value: 'SL', label: 'Saarland' },
          { value: 'SN', label: 'Sachsen' },
          { value: 'ST', label: 'Sachsen-Anhalt' },
          { value: 'SH', label: 'Schleswig-Holstein' },
          { value: 'TH', label: 'Thüringen' }
        ];
      case 'AT':
        return [
          { value: '', label: 'Bitte wählen' },
          { value: 'W', label: 'Wien' },
          { value: 'NO', label: 'Niederösterreich' },
          { value: 'OO', label: 'Oberösterreich' },
          { value: 'ST', label: 'Steiermark' },
          { value: 'K', label: 'Kärnten' },
          { value: 'S', label: 'Salzburg' },
          { value: 'T', label: 'Tirol' },
          { value: 'V', label: 'Vorarlberg' },
          { value: 'B', label: 'Burgenland' }
        ];
      case 'CH':
        return [
          { value: '', label: 'Bitte wählen' },
          { value: 'ZH', label: 'Zürich' },
          { value: 'BE', label: 'Bern' },
          { value: 'LU', label: 'Luzern' },
          { value: 'UR', label: 'Uri' },
          { value: 'SZ', label: 'Schwyz' },
          { value: 'OW', label: 'Obwalden' },
          { value: 'NW', label: 'Nidwalden' },
          { value: 'GL', label: 'Glarus' },
          { value: 'ZG', label: 'Zug' },
          { value: 'FR', label: 'Freiburg' },
          { value: 'SO', label: 'Solothurn' },
          { value: 'BS', label: 'Basel-Stadt' },
          { value: 'BL', label: 'Basel-Landschaft' },
          { value: 'SH', label: 'Schaffhausen' },
          { value: 'AR', label: 'Appenzell Ausserrhoden' },
          { value: 'AI', label: 'Appenzell Innerrhoden' },
          { value: 'SG', label: 'St. Gallen' },
          { value: 'GR', label: 'Graubünden' },
          { value: 'AG', label: 'Aargau' },
          { value: 'TG', label: 'Thurgau' },
          { value: 'TI', label: 'Tessin' },
          { value: 'VD', label: 'Waadt' },
          { value: 'VS', label: 'Wallis' },
          { value: 'NE', label: 'Neuenburg' },
          { value: 'GE', label: 'Genf' },
          { value: 'JU', label: 'Jura' }
        ];
      default:
        return [{ value: '', label: 'Bitte wählen' }];
    }
  };

  const sendRentalRequest = async () => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-ef9a48d5/rental-request`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (result.success) {
        toast.success('Ihre Anfrage wurde erfolgreich übermittelt!');
        
        if (result.emailSent) {
          toast.success('Bestätigungs-E-Mail wurde gesendet.');
        } else {
          toast.info('Ihre Anfrage wurde gespeichert. E-Mail-Versand steht noch aus.');
        }
        
        // Reset form
        setTimeout(() => {
          setFormData({
            country: 'DE',
            companyName: '',
            street: '',
            zipCode: '',
            city: '',
            state: '',
            taxId: '',
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            position: '',
            vehicleType: '',
            rentalDuration: '',
            startDate: '',
            additionalNotes: ''
          });
          setCurrentStep(1);
          setIsSubmitting(false);
        }, 2000);
        
      } else {
        toast.error(result.error || 'Ein Fehler ist aufgetreten.');
        setIsSubmitting(false);
      }

    } catch (error) {
      console.error('Error submitting rental request:', error);
      toast.error('Ein Fehler ist aufgetreten beim Senden Ihrer Anfrage.');
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      sendRentalRequest();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Progress Steps */}
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="w-full px-4 sm:px-6 lg:px-12">
          <div className="flex items-center justify-between">
            {/* Logo - Left */}
            <div className="flex items-center flex-shrink-0 cursor-pointer" onClick={onBack}>
              <img src={logo} alt="Autogalerie Reutlingen" className="h-12 w-auto" />
            </div>
            
            {/* Progress Steps - Right */}
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <span className={currentStep === 1 ? 'text-gray-900' : 'text-gray-400'} style={{ fontWeight: currentStep === 1 ? 700 : 400 }}>
                  1. Firmendetails
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className={currentStep === 2 ? 'text-gray-900' : 'text-gray-400'} style={{ fontWeight: currentStep === 2 ? 700 : 400 }}>
                  2. Kontaktdaten
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className={currentStep === 3 ? 'text-gray-900' : 'text-gray-400'} style={{ fontWeight: currentStep === 3 ? 700 : 400 }}>
                  3. Abschluss
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 py-12">
        <div className="w-full px-4 sm:px-6 lg:px-12">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.2fr] gap-16 xl:gap-24 items-start">
            {/* Left Side - Hero Image */}
            <div className="lg:sticky lg:top-8">
              <img
                src={heroImage}
                alt="IHR FAHRZEUG - Genau dann, wenn Sie es brauchen"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>

            {/* Right Side - Form */}
            <div className="flex flex-col max-w-2xl lg:ml-8">
              {/* Step 1: Company Details */}
              {currentStep === 1 && (
                <>
                  <div className="mb-6">
                    <h1 className="text-gray-900 mb-3" style={{ fontSize: '32px', lineHeight: '40px' }}>
                      Ihre Firmenangaben für ein unverbindliches Angebot
                    </h1>
                    <p className="text-gray-600" style={{ fontSize: '18px', lineHeight: '28px' }}>
                      Bitte geben Sie hier Ihre Firmendaten ein. Falls Sie den Namen nicht in der Liste finden, können Sie ihn manuell hinzufügen.
                    </p>
                  </div>

                  <form className="space-y-4">
                    {/* Country */}
                    <div>
                      <label className="block text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '16px' }}>
                        Land/Region der Registrierung
                      </label>
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all bg-white hover:border-gray-400"
                        style={{ fontSize: '16px' }}
                      >
                        <option value="DE">Deutschland</option>
                        <option value="AT">Österreich</option>
                        <option value="CH">Schweiz</option>
                      </select>
                    </div>

                    {/* Company Name */}
                    <div>
                      <label className="block text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '16px' }}>
                        Firmenname (offiziell)
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all hover:border-gray-400"
                        style={{ fontSize: '16px' }}
                      />
                    </div>

                    {/* Street and ZIP */}
                    <div className="grid grid-cols-2 gap-5">
                      <div>
                        <label className="block text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '16px' }}>
                          Straße
                        </label>
                        <input
                          type="text"
                          name="street"
                          value={formData.street}
                          onChange={handleInputChange}
                          className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all hover:border-gray-400"
                          style={{ fontSize: '16px' }}
                        />
                      </div>
                      <div>
                        <label className="block text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '16px' }}>
                          PLZ
                        </label>
                        <input
                          type="text"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all hover:border-gray-400"
                          style={{ fontSize: '16px' }}
                        />
                      </div>
                    </div>

                    {/* City and State */}
                    <div className="grid grid-cols-2 gap-5">
                      <div>
                        <label className="block text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '16px' }}>
                          Stadt
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all hover:border-gray-400"
                          style={{ fontSize: '16px' }}
                        />
                      </div>
                      <div>
                        <label className="block text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '16px' }}>
                          {getStateLabel()}
                        </label>
                        <select
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all bg-white hover:border-gray-400"
                          style={{ fontSize: '16px' }}
                        >
                          {getStateOptions().map(option => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Tax ID */}
                    <div>
                      <label className="block text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '16px' }}>
                        Steuernummer <span className="text-gray-500" style={{ fontWeight: 400 }}>(optional)</span>
                      </label>
                      <input
                        type="text"
                        name="taxId"
                        value={formData.taxId}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all hover:border-gray-400"
                        style={{ fontSize: '16px' }}
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="button"
                      onClick={handleNext}
                      className="w-full bg-[#af2b25] text-white py-5 rounded-2xl hover:bg-[#8f221d] transition-all shadow-lg hover:shadow-xl mt-6"
                      style={{ fontWeight: 700, fontSize: '18px', letterSpacing: '0.5px' }}
                    >
                      WEITER
                    </button>
                  </form>
                </>
              )}

              {/* Step 2: Personal Details */}
              {currentStep === 2 && (
                <>
                  <div className="mb-6">
                    <h1 className="text-gray-900 mb-3" style={{ fontSize: '32px', lineHeight: '40px' }}>
                      Nur noch ein paar Schritte zu Ihrem persönlichen Angebot
                    </h1>
                    <p className="text-gray-600" style={{ fontSize: '18px', lineHeight: '28px' }}>
                      Bitte geben Sie Ihre Kontaktdaten an, damit wir Sie bezüglich Ihrer Mietanfrage erreichen können.
                    </p>
                  </div>

                  <form className="space-y-4">
                    {/* First and Last Name */}
                    <div className="grid grid-cols-2 gap-5">
                      <div>
                        <label className="block text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '16px' }}>
                          Vorname
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all hover:border-gray-400"
                          style={{ fontSize: '16px' }}
                        />
                      </div>
                      <div>
                        <label className="block text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '16px' }}>
                          Nachname
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all hover:border-gray-400"
                          style={{ fontSize: '16px' }}
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '16px' }}>
                        E-Mail-Adresse
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all hover:border-gray-400"
                        style={{ fontSize: '16px' }}
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '16px' }}>
                        Telefonnummer
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all hover:border-gray-400"
                        style={{ fontSize: '16px' }}
                        placeholder="+49"
                      />
                    </div>

                    {/* Position */}
                    <div>
                      <label className="block text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '16px' }}>
                        Position in der Firma
                      </label>
                      <input
                        type="text"
                        name="position"
                        value={formData.position}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all hover:border-gray-400"
                        style={{ fontSize: '16px' }}
                      />
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-5 mt-6">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="flex-1 bg-gray-100 text-gray-700 py-5 rounded-2xl hover:bg-gray-200 transition-all"
                        style={{ fontWeight: 700, fontSize: '18px', letterSpacing: '0.5px' }}
                      >
                        ZURÜCK
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="flex-1 bg-[#af2b25] text-white py-5 rounded-2xl hover:bg-[#8f221d] transition-all shadow-lg hover:shadow-xl"
                        style={{ fontWeight: 700, fontSize: '18px', letterSpacing: '0.5px' }}
                      >
                        WEITER
                      </button>
                    </div>
                  </form>
                </>
              )}

              {/* Step 3: Finalization */}
              {currentStep === 3 && (
                <>
                  <div className="mb-6">
                    <h1 className="text-gray-900 mb-3" style={{ fontSize: '32px', lineHeight: '40px' }}>
                      Fast geschafft! Ihre Mietvorlieben
                    </h1>
                    <p className="text-gray-600" style={{ fontSize: '18px', lineHeight: '28px' }}>
                      Teilen Sie uns Ihre Mietanforderungen mit, und wir bereiten ein individuelles Angebot für Sie vor.
                    </p>
                  </div>

                  <form className="space-y-4">
                    {/* Vehicle Type */}
                    <div>
                      <label className="block text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '16px' }}>
                        Bevorzugter Fahrzeugtyp
                      </label>
                      <select
                        name="vehicleType"
                        value={formData.vehicleType}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all bg-white hover:border-gray-400"
                        style={{ fontSize: '16px' }}
                      >
                        <option value="">Bitte wählen</option>
                        <option value="small">Small Van – City size (L1H1)</option>
                        <option value="medium">Medium Van – Standard (L2H2)</option>
                        <option value="large">Large Van – Long cargo (L3H2)</option>
                        <option value="any">Beliebig verfügbar</option>
                      </select>
                    </div>

                    {/* Rental Duration */}
                    <div>
                      <label className="block text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '16px' }}>
                        Erwartete Mietdauer
                      </label>
                      <select
                        name="rentalDuration"
                        value={formData.rentalDuration}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all bg-white hover:border-gray-400"
                        style={{ fontSize: '16px' }}
                      >
                        <option value="">Bitte wählen</option>
                        <option value="daily">Täglich (1-6 Tage)</option>
                        <option value="weekly">Wöchentlich (1-4 Wochen)</option>
                        <option value="monthly">Monatlich (1-12 Monate)</option>
                        <option value="longterm">Langzeit (12+ Monate)</option>
                      </select>
                    </div>

                    {/* Start Date */}
                    <div>
                      <label className="block text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '16px' }}>
                        Gewünschtes Startdatum
                      </label>
                      <input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleInputChange}
                        className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none transition-all hover:border-gray-400"
                        style={{ fontSize: '16px' }}
                      />
                    </div>

                    {/* Additional Notes */}
                    <div>
                      <label className="block text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '16px' }}>
                        Zusätzliche Notizen <span className="text-gray-500" style={{ fontWeight: 400 }}>(optional)</span>
                      </label>
                      <textarea
                        name="additionalNotes"
                        value={formData.additionalNotes}
                        onChange={handleInputChange}
                        rows={4}
                        className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-red-700 focus:border-red-700 outline-none resize-none transition-all hover:border-gray-400"
                        placeholder="Besondere Anforderungen oder Fragen..."
                        style={{ fontSize: '16px' }}
                      />
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-5 mt-6">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="flex-1 bg-gray-100 text-gray-700 py-5 rounded-2xl hover:bg-gray-200 transition-all"
                        style={{ fontWeight: 700, fontSize: '18px', letterSpacing: '0.5px' }}
                      >
                        ZURÜCK
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="flex-1 bg-[#af2b25] text-white py-5 rounded-2xl hover:bg-[#8f221d] transition-all shadow-lg hover:shadow-xl"
                        style={{ fontWeight: 700, fontSize: '18px', letterSpacing: '0.5px' }}
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Wird gesendet...' : 'ANFRAGE ABSENDEN'}
                      </button>
                    </div>

                    {/* Help Text */}
                    <div className="text-center mt-6">
                      <p className="text-gray-500" style={{ fontSize: '14px' }}>
                        Mit dem Absenden bestätigen Sie unsere{' '}
                        <a href="#" className="text-[#af2b25] underline hover:text-[#8f221d]">
                          Datenschutzerklärung
                        </a>
                      </p>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 mt-auto">
        <div className="w-full px-4 sm:px-6 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">
                Impressum & Datenschutz
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Keine Weitergabe persönlicher Daten
              </a>
              <a href="#" className="hover:text-white transition-colors">
                AGB
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Cookie-Einstellungen
              </a>
            </div>
            <div className="text-sm">
              © Autogalerie Reutlingen {new Date().getFullYear()}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
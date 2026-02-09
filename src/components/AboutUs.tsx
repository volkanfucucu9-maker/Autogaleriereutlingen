import bannerImage from 'figma:asset/6db94d7faab52178cd4ad5936594117b538cfec2.png';

export function AboutUs() {
  return (
    <section id="about" className="py-24 bg-gray-50">
      {/* Banner Image - Full Width */}
      <div className="w-full mb-16">
        <img 
          src={bannerImage}
          alt="Bereit loszufahren - Ihre Sicherheit auf der Straße"
          className="w-full h-auto object-contain shadow-lg"
        />
      </div>
      
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
            Ihr zuverlässiger Partner rund ums Auto.
          </h2>
          
          {/* Subheading */}
          <h3 className="text-2xl md:text-3xl text-gray-800 mb-8 text-center">
            Willkommen bei der Autogalerie Reutlingen.
          </h3>

          {/* Introduction */}
          <div className="space-y-6 text-gray-700 text-lg leading-relaxed mb-12">
            <p>
              Seit über 20 Jahren sind wir für die Menschen in Reutlingen und Umgebung da – mit einer einfachen Philosophie: Wir begegnen jedem Kunden als Partner.
            </p>
            
            <p>
              In einer Branche, die oft von schnellen Geschäften geprägt ist, setzen wir auf langfristige Beziehungen. In den letzten zwei Jahrzehnten haben wir uns einen Ruf aufgebaut, der auf Transparenz und handwerklicher Qualität basiert. Bei uns sind Sie keine Nummer, sondern ein Fahrer, der Lösungen sucht.
            </p>
          </div>

          {/* Services Section */}
          <div className="mb-12">
            <h4 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
              Unser Angebot für Sie:
            </h4>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Service 1 */}
              <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <h5 className="text-xl font-semibold text-red-700 mb-4">
                  Verkauf mit Vertrauen
                </h5>
                <p className="text-gray-600 leading-relaxed">
                  Entdecken Sie unsere Auswahl an geprüften Fahrzeugen mit der Unterstützung unseres freundlichen Verkaufsteams.
                </p>
              </div>

              {/* Service 2 */}
              <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <h5 className="text-xl font-semibold text-red-700 mb-4">
                  Einfach Mieten
                </h5>
                <p className="text-gray-600 leading-relaxed">
                  Ob für einen Tag, eine Woche oder einen Monat – wir machen die Autovermietung unkompliziert und stressfrei.
                </p>
              </div>

              {/* Service 3 */}
              <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <h5 className="text-xl font-semibold text-red-700 mb-4">
                  Sicher Fahren
                </h5>
                <p className="text-gray-600 leading-relaxed">
                  Unsere erfahrenen Mechaniker kümmern sich um Ihr Auto, als wäre es ihr eigenes, und garantieren erstklassige Reparaturen und Wartung.
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-red-700 text-white p-8 rounded-xl">
            <p className="text-xl font-medium">
              Besuchen Sie uns noch heute und erleben Sie, warum Autofahrer der Autogalerie Reutlingen seit über 20 Jahren vertrauen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
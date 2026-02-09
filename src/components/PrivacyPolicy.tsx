import { ArrowLeft } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

export function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="w-full px-4 sm:px-6 lg:px-12 py-4">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Zurück</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="w-full px-4 sm:px-6 lg:px-12 py-12 max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-12">DATENSCHUTZHINWEISE</h1>

        <div className="space-y-8">
          {/* Quick Links */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <ul className="space-y-2 text-blue-600">
                <li>
                  <a href="#datenschutz-deutsch" className="hover:underline">
                    • Datenschutzhinweise (Deutsch)
                  </a>
                </li>
                <li>
                  <a href="#datenschutz-englisch" className="hover:underline">
                    • Datenschutzhinweise (Englisch)
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* EU Data Act Section */}
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">INFORMATIONEN ZUM EU DATA ACT</h2>
            <ul className="space-y-2 text-blue-600">
              <li>
                <a href="https://drive.google.com/file/d/1IyeKI6h3euhO8NKVmeWC97EHXpmVeLXe/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  • Informationen zum EU Data Act (Deutsch)
                </a>
              </li>
              <li>
                <a href="https://drive.google.com/file/d/1uWzmt1d2K6RpnxtE2QaJy8tsgbOJT5F4/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  • Informationen zum EU Data Act (Englisch)
                </a>
              </li>
            </ul>
          </section>

          {/* Cookie Guidelines */}
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">COOKIERICHTLINIEN</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Autogalerie Reutlingen hat technische und organisatorische Maßnahmen ergriffen, um Ihre personenbezogenen Daten zu schützen, insbesondere gegen zufällige oder vorsätzliche Manipulation, Verlust, Zerstörung oder Zugriff unbefugter Personen. Diese Sicherheitsmaßnahmen werden entsprechend der technologischen Entwicklung fortlaufend angepasst.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-4 mt-8">COOKIE</h3>
            <div className="text-gray-700 leading-relaxed space-y-4">
              <p>
                Beim Besuch unserer Websites kann es sein, dass durch uns veranlasst Informationen in Form eines "Cookies" auf Ihrem Computer abgelegt werden. "Cookies" sind kleine Textdateien, die von einem Webserver auf Ihre Festplatte kopiert werden. Cookies enthalten Informationen, die später von einem Webserver in der Domäne gelesen werden können, in der das Cookie an Sie vergeben wurde. Cookies können keine Programme ausführen oder Viren auf Ihren Computer platzlegen. Die von uns verwendeten Cookies enthalten keine personenbezogenen Angaben und werden mit solchen auch nicht zusammengeführt.
              </p>
              <p>
                Die von uns von uns verwendeten Cookies sind sog. Session-Cookies, welche erforderlich sind, um Ihren Besuch komfortabel zu halten, d.h. um sicherzustellen, dass z. B. Ihre bereits im Rahmen der Reservierung oder sonstiger Angaben während der Sitzung erhalten bleiben. Darüber hinaus befolgen wir Session-Cookies, um sicherzustellen, dass ein bestimmtes Angebot, dass Sie auf den jeweiligen Seiten der Website gesehen haben, auch auf der nächsten Seite der Website weiterhin angeboten werden kann. Sollten Sie sich jedoch nach Ihrem späteren Besuch der Website zu erkennen, ob Sie sich für bestimmte Angebote besonders interessieren, was uns ermöglicht, Ihnen solche Angebote zielgerichtet auf der Website anzuzeigen. Sollten Sie sich bereits bei uns registriert haben, können wir mit Hilfe der Session-Cookies feststellen, dass Sie bereits auf einer anderen Seite der Website angemeldet waren, sodass Sie sich nicht erneut anmelden müssen. Dadurch können wir unsere Angebote und Inhalte individueller auf Sie abstimmen. Diese Cookies haben eine Lebensdauer von einem Jahr und werden dann automatisch gelöscht. Schließlich benötigen wir zur Abrechnung mit unseren Partnern Cookies um ermitteln zu können, was auf Seiten steht; wenn Cookies abgelehnt werden, lassen wir sie die Seiten steuertr. Wenn Cookies angenommen werden, hat ein Cookie hat eine Lebensdauer von 31 Tagen. Sie haben die Möglichkeit, Cookies anzunehmen oder abzulehnen. Die Mehrzahl der Webbrowser nimmt Cookies automatisch an. Sie können jedoch die Regel über die Browsereinstellung festlegen, dass grundsätzlich keine Cookies auf Ihrer Festplatte gespeichert werden sollen. Wenn Cookies abgelehnt werden, kann es sein, dass Sie die einige Funktionen der Website nicht mehr verwenden können. Wenn Cookies auf Ihrer Festplatte gespeichert werden, können Sie die akzeptierten Cookies zu einem späteren Zeitpunkt wieder löschen. Im Internet Explorer 8 können Sie z. B. Cookies löschen, indem Sie die "Extras" &gt; "Browserverlauf löschen" auswählen und auf die Schaltfläche "Cookies und Websitedaten löschen. Wenn Sie die Cookies löschen, werden alle Einstellungen, die von diesen Cookies gesteuert werden, einschließlich Werbeeinstellungen, gelöscht und können möglicherweise nicht mehr wiedergestellt werden.
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-4 mt-8">COOKIE-Einstellungen</h3>
            <p className="text-gray-700 leading-relaxed">
              Ihre Cookie-Einstellungen können sie im Footer unter "Cookie-Einstellungen" anpassen.
            </p>
          </section>

          {/* Additional Privacy Sections */}
          <section id="datenschutz-deutsch" className="mt-16 pt-8 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Datenschutzhinweise (Deutsch)</h2>
            <p className="text-gray-700 leading-relaxed">
              Diese Datenschutzhinweise erläutern, welche Daten wir erheben, wie wir diese verwenden und welche Rechte Sie haben. Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst und behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
            </p>
            <div className="mt-6 space-y-4 text-gray-700">
              <h3 className="text-lg font-semibold text-gray-900">Verantwortlicher</h3>
              <p>
                Autogalerie Reutlingen<br />
                Stuttgarter Str. 39/1<br />
                72766 Reutlingen<br />
                Telefon: 07121 7538368<br />
                E-Mail: info@ag-rt.de
              </p>
            </div>
          </section>

          <section id="datenschutz-englisch" className="mt-16 pt-8 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Privacy Policy (English)</h2>
            <p className="text-gray-700 leading-relaxed">
              This privacy policy explains what data we collect, how we use it, and what rights you have. We take the protection of your personal data very seriously and treat your personal data confidentially and in accordance with statutory data protection regulations and this privacy policy.
            </p>
            <div className="mt-6 space-y-4 text-gray-700">
              <h3 className="text-lg font-semibold text-gray-900">Responsible Party</h3>
              <p>
                Autogalerie Reutlingen<br />
                Stuttgarter Str. 39/1<br />
                72766 Reutlingen, Germany<br />
                Phone: +49 7121 7538368<br />
                Email: info@ag-rt.de
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
import { 
  Globe, 
  Cpu, 
  Boxes, 
  ShieldCheck, 
  Handshake, 
  Ship, 
  FileText, 
  ScanEye, 
  Award,
  ArrowRight, 
  Star 
} from 'lucide-react';
import type { Language } from '../App';

interface ServicesProps {
  language: Language;
  id?: string;
  onNavigate: (id: string) => void;
}

export default function Services({ language, id, onNavigate }: ServicesProps) {

  const content = {
    pl: {
      sectionTitle: 'POZNAJ NASZĄ OFERTĘ',
      sectionDesc: 'Jesteśmy Twoim strategicznym partnerem w globalnym łańcuchu dostaw. Łączymy rynki, eliminujemy bariery i zapewniamy bezpieczeństwo każdej transakcji. Sprawdź, jak możemy wesprzeć Twój biznes.',
      ctaContact: 'SKONTAKTUJ SIĘ',
      ctaWhyUs: 'DLACZEGO WARTO?',
      items: [
        {
          icon: Globe,
          title: 'Import Globalny',
          desc: 'Kompleksowa obsługa importu towarów z kluczowych rynków azjatyckich (Chiny, Wietnam), Ameryki Północnej oraz Unii Europejskiej. Znajdujemy dostawców i negocjujemy ceny.'
        },
        {
          icon: Cpu,
          title: 'Eksport Technologii',
          desc: 'Hurtowa dystrybucja i eksport nowoczesnej elektroniki użytkowej, podzespołów GSM, sprzętu IT oraz innowacyjnych rozwiązań technicznych na rynki zagraniczne.'
        },
        {
          icon: Boxes,
          title: 'Zamówienia Wolumenowe',
          desc: 'Realizacja zamówień wielkokontenerowych dla dużych sieci handlowych i dystrybutorów. Gwarantujemy płynność dostaw przy największych wolumenach na rynku.'
        },
        {
          icon: ShieldCheck,
          title: 'Sektor Rządowy i NATO',
          desc: 'Specjalistyczne zaopatrzenie dla wojska i instytucji państwowych. Pełna obsługa kontraktów w ramach struktur NATO z zachowaniem najwyższych klauzul bezpieczeństwa.'
        },
        {
          icon: Handshake,
          title: 'Pośrednictwo Handlowe',
          desc: 'Łączymy globalnych producentów z lokalnymi odbiorcami. Działamy jako zaufany broker w transakcjach międzynarodowych, zabezpieczając interesy obu stron.'
        },
        {
          icon: Ship,
          title: 'Logistyka Multimodalna',
          desc: 'Organizacja transportu morskiego, lotniczego i drogowego. Dobieramy optymalne trasy i przewoźników, aby zminimalizować czas i koszt dostawy towaru.'
        },
        {
          icon: FileText,
          title: 'Dokumentacja Celna',
          desc: 'Przejmujemy pełną odpowiedzialność za procedury celne i skarbowe. Przygotowujemy kompletną dokumentację importową i eksportową, eliminując ryzyko przestojów.'
        },
        {
          icon: ScanEye,
          title: 'Kontrola Jakości',
          desc: 'Przeprowadzamy rygorystyczne audyty w fabrykach przed wysyłką towaru. Weryfikujemy zgodność ze specyfikacją, abyś otrzymał produkt najwyższej klasy.'
        },
        {
          icon: Award,
          title: 'Certyfikacja i Normy',
          desc: 'Dbamy o spełnienie wszelkich norm prawnych i technicznych (CE, RoHS, normy wojskowe). Uzyskujemy niezbędne certyfikaty dopuszczające towar do obrotu.'
        }
      ]
    },
    en: {
      sectionTitle: 'DISCOVER OUR OFFER',
      sectionDesc: 'We are your strategic partner in the global supply chain. We connect markets, eliminate barriers, and ensure the security of every transaction. See how we can support your business.',
      ctaContact: 'CONTACT US',
      ctaWhyUs: 'WHY US?',
      items: [
        { icon: Globe, title: 'Global Import', desc: 'Comprehensive handling of imports from key Asian markets (China, Vietnam), North America, and the EU. We find suppliers and negotiate prices.' },
        { icon: Cpu, title: 'Technology Export', desc: 'Wholesale distribution and export of modern consumer electronics, GSM components, IT equipment, and innovative technical solutions.' },
        { icon: Boxes, title: 'Volume Orders', desc: 'Fulfillment of multi-container orders for large retail chains and distributors. We guarantee supply continuity for the largest market volumes.' },
        { icon: ShieldCheck, title: 'Government & NATO', desc: 'Specialized supply for military and state institutions. Full handling of contracts within NATO structures maintaining highest security clauses.' },
        { icon: Handshake, title: 'Trade Brokerage', desc: 'Connecting global manufacturers with local recipients. We act as a trusted broker in international transactions, securing interests of both parties.' },
        { icon: Ship, title: 'Multimodal Logistics', desc: 'Organization of sea, air, and road transport. We select optimal routes and carriers to minimize delivery time and costs.' },
        { icon: FileText, title: 'Customs Documentation', desc: 'We take full responsibility for customs and tax procedures. We prepare complete import/export documentation, eliminating risk of delays.' },
        { icon: ScanEye, title: 'Quality Control', desc: 'We conduct rigorous factory audits before shipment. We verify compliance with specifications to ensure you receive top-class products.' },
        { icon: Award, title: 'Certification & Standards', desc: 'We ensure compliance with all legal and technical standards (CE, RoHS, military norms). We obtain necessary certificates for market release.' }
      ]
    },
    de: {
      sectionTitle: 'UNSER ANGEBOT ENTDECKEN',
      sectionDesc: 'Wir sind Ihr strategischer Partner in der globalen Lieferkette. Wir verbinden Märkte, beseitigen Barrieren und gewährleisten die Sicherheit jeder Transaktion. Sehen Sie, wie wir Ihr Unternehmen unterstützen können.',
      ctaContact: 'KONTAKT',
      ctaWhyUs: 'WARUM WIR?',
      items: [
        { icon: Globe, title: 'Globaler Import', desc: 'Umfassende Abwicklung von Importen aus den asiatischen Schlüsselmärkten, Nordamerika und der EU. Wir finden Lieferanten und verhandeln Preise.' },
        { icon: Cpu, title: 'Technologie-Export', desc: 'Großhandelsvertrieb und Export von moderner Unterhaltungselektronik, GSM-Komponenten, IT-Ausrüstung und innovativen technischen Lösungen.' },
        { icon: Boxes, title: 'Volumenbestellungen', desc: 'Abwicklung von Großcontaineraufträgen für große Einzelhandelsketten. Wir garantieren Lieferkontinuität bei den größten Marktvolumina.' },
        { icon: ShieldCheck, title: 'Regierung & NATO', desc: 'Spezialisierte Versorgung für Militär und staatliche Institutionen. Volle Abwicklung von Verträgen innerhalb der NATO-Strukturen.' },
        { icon: Handshake, title: 'Handelsvermittlung', desc: 'Verbindung globaler Hersteller mit lokalen Empfängern. Wir agieren als vertrauenswürdiger Broker bei internationalen Transaktionen.' },
        { icon: Ship, title: 'Multimodale Logistik', desc: 'Organisation von See-, Luft- und Straßentransporten. Wir wählen optimale Routen und Spediteure, um Zeit und Kosten zu minimieren.' },
        { icon: FileText, title: 'Zolldokumentation', desc: 'Wir übernehmen die volle Verantwortung für Zollverfahren. Wir erstellen die komplette Import-/Exportdokumentation und vermeiden Verzögerungen.' },
        { icon: ScanEye, title: 'Qualitätskontrolle', desc: 'Wir führen strenge Audits in Fabriken vor dem Versand durch. Wir überprüfen die Einhaltung der Spezifikationen für erstklassige Produkte.' },
        { icon: Award, title: 'Zertifizierung', desc: 'Wir sorgen für die Einhaltung aller rechtlichen und technischen Normen (CE, RoHS, Militärstandards). Wir beschaffen notwendige Zertifikate.' }
      ]
    }
  };

  const t = content[language];

  // Kolory Hardcoded
  const corporateNavy = '#1B365D';
  const corporateGold = '#D4AF37';

  return (
    <section id={id} className="py-24 bg-white relative overflow-hidden">
      
      {/* Tło dekoracyjne */}
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ 
             backgroundImage: `radial-gradient(${corporateNavy} 1px, transparent 1px)`, 
             backgroundSize: '30px 30px' 
           }}>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* NAGŁÓWEK SEKCJI */}
        <div className="flex flex-col items-center mb-20 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-widest text-[#D4AF37] uppercase mb-6">
            {t.sectionTitle}
          </h2>
          {/* Tekst sprzedażowy */}
          <p className="max-w-3xl text-slate-600 text-lg leading-relaxed mb-8">
            {t.sectionDesc}
          </p>
          {/* Podkreślenie */}
          <div className="w-32 h-[3px]" style={{ backgroundColor: corporateNavy }}></div>
        </div>

        {/* GRID 3x3 KAFELKÓW */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.items.map((item, index) => (
            <div 
              key={index}
              className="group bg-white p-8 rounded-xl border border-[#D4AF37]/20 shadow-sm hover:shadow-[0_10px_40px_-10px_rgba(212,175,55,0.25)] hover:border-[#D4AF37] transition-all duration-300 flex flex-col items-start h-full"
            >
              {/* IKONA */}
              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm"
                style={{ backgroundColor: corporateNavy }}
              >
                <item.icon className="text-[#D4AF37]" size={28} />
              </div>

              {/* TYTUŁ - NAPRAWIONY: Zmienia kolor na złoty (hover:text-[#D4AF37]) */}
              <h3 
                className="text-xl font-bold mb-4 transition-colors text-[#1B365D] group-hover:text-[#D4AF37]"
              >
                {item.title}
              </h3>

              {/* OPIS */}
              <p className="text-slate-600 leading-relaxed text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* PRZYCISKI DOLNE - Z animacją unoszenia */}
        <div className="mt-20 flex flex-col sm:flex-row justify-center items-center gap-6">
            
            {/* Przycisk 1: Start Złoty -> Hover Biały */}
            <button 
                onClick={() => onNavigate('contact')}
                className="font-bold py-4 px-10 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 min-w-[240px] border-2 hover:-translate-y-1"
                style={{ 
                  backgroundColor: corporateGold, 
                  color: 'white',
                  borderColor: corporateGold
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.color = corporateGold;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = corporateGold;
                  e.currentTarget.style.color = 'white';
                }}
            >
                <span>{t.ctaContact}</span>
                <ArrowRight size={20} />
            </button>

            {/* Przycisk 2: Start Biały -> Hover Złoty */}
            <button 
                onClick={() => onNavigate('stats')} 
                className="font-bold py-4 px-10 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 min-w-[240px] border-2 hover:-translate-y-1"
                style={{ 
                  backgroundColor: 'white', 
                  color: corporateGold,
                  borderColor: corporateGold
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = corporateGold;
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.color = corporateGold;
                }}
            >
                <span>{t.ctaWhyUs}</span>
                <Star size={20} />
            </button>
        </div>

      </div>
    </section>
  );
}
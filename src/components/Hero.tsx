import { ArrowRight, ShieldCheck } from 'lucide-react';
import type { Language } from '../App';
import heroImageMobile from '../assets/hero.png';
import heroImageDesktop from '../assets/hero1.png';

interface HeroProps {
  language: Language;
  id?: string;
  onNavigate: (id: string) => void;
}

export default function Hero({ language, id, onNavigate }: HeroProps) {
  
  const content = {
    pl: {
      subheadline: 'IMPORT / EKSPORT / KONTRAKTY RZĄDOWE',
      headlinePrefix: 'Global Focused – ',
      headlineRest: 'nasze globalne możliwości, Twoje bezpieczeństwo.',
      description: 'Jako lider hurtowego handlu elektroniką i komponentami przemysłowymi, obsługujemy strategiczne kontrakty dla sieci handlowych oraz struktur NATO. Gwarantujemy najniższe ceny dzięki pominięciu pośredników, pełne bezpieczeństwo transakcji oraz kompleksową logistykę na rynkach azjatyckich, europejskich i amerykańskich.',
      ctaPrimary: 'OFERTA',
      ctaSecondary: 'SPRAWDŹ KORZYŚCI',
      // Dodano znak nowej linii \n dla rozdzielenia sloganu
      overlayText: 'Duże wolumeny. Globalne możliwości. Najlepsze ceny. Global Focused - Twój partner w handlu międzynarodowym.'
    },
    en: {
      subheadline: 'IMPORT / EXPORT / GOVERNMENT CONTRACTS',
      headlinePrefix: 'Global Focused – ',
      headlineRest: 'our global opportunities, your security.',
      description: 'As a leader in wholesale electronics and industrial components trading, we handle strategic contracts for retail chains and NATO structures. We guarantee the lowest prices by bypassing intermediaries, ensuring full transaction security and comprehensive logistics across Asian, European, and American markets.',
      ctaPrimary: 'OFFER',
      ctaSecondary: 'CHECK BENEFITS',
      overlayText: 'High volumes. Global opportunities. Best prices. Global Focused - Your partner in international trade.'
    },
    de: {
      subheadline: 'IMPORT / EXPORT / REGIERUNGSVERTRÄGE',
      headlinePrefix: 'Global Focused – ',
      headlineRest: 'unsere globalen Möglichkeiten, Ihre Sicherheit.',
      description: 'Als führender Großhändler für Elektronik und Industriekomponenten betreuen wir strategische Verträge für Einzelhandelsketten und NATO-Strukturen. Wir garantieren Tiefstpreise durch den Verzicht auf Zwischenhändler, volle Transaktionssicherheit und umfassende Logistik auf asiatischen, europäischen und amerikanischen Märkten.',
      ctaPrimary: 'ANGEBOT',
      ctaSecondary: 'VORTEILE PRÜFEN',
      overlayText: 'Große Volumina. Globale Möglichkeiten. Beste Preise. Global Focused - Ihr Partner im internationalen Handel.'
    }
  };

  const t = content[language];

  return (
    <section id={id} className="relative min-h-screen flex items-center pt-28 pb-16 bg-white">
      
      <div className="container max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* LEWA STRONA (TEKST) */}
          <div className="flex flex-col space-y-6 lg:pr-8 justify-center text-center lg:text-left items-center lg:items-start">
            
            {/* Mały nagłówek - UKRYTY NA MOBILE */}
            <div className="hidden lg:flex items-center space-x-3">
              <div className="h-[2px] w-6 bg-[#D4AF37]"></div>
              <span className="text-[#D4AF37] font-bold tracking-widest text-xs uppercase">
                {t.subheadline}
              </span>
            </div>

            {/* Główny nagłówek */}
            <h1 className="text-4xl lg:text-5xl font-serif font-bold leading-tight text-black">
              <span>{t.headlinePrefix}</span>
              <span className="text-[#D4AF37]">
                {t.headlineRest}
              </span>
            </h1>

            {/* Opis */}
            <p className="text-base text-gray-700 leading-relaxed max-w-xl">
              {t.description}
            </p>

            {/* PRZYCISKI */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto">
              <button 
                onClick={() => onNavigate('services')}
                className="bg-[#D4AF37] hover:bg-[#b5952f] text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-[#D4AF37]/20 transition-all duration-300 flex items-center justify-center space-x-2 w-full sm:w-auto"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowRight size={18} />
              </button>

              <button 
                onClick={() => onNavigate('stats')}
                className="bg-white border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-stone-50 font-bold py-3 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2 w-full sm:w-auto"
              >
                <span>{t.ctaSecondary}</span>
                <ShieldCheck size={18} />
              </button>
            </div>
          </div>

          {/* PRAWA STRONA (OBRAZ) */}
          <div className="relative flex justify-center lg:justify-end w-full">
             
             {/* Złota ramka (narożniki) */}
             <div className="absolute -top-3 -left-3 w-16 h-16 border-t-[3px] border-l-[3px] border-[#D4AF37] z-10"></div>
             <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-[3px] border-r-[3px] border-[#D4AF37] z-10"></div>

             {/* Kontener obrazka */}
             <div className="relative w-full rounded-lg overflow-hidden shadow-2xl bg-gray-100 group">
                
                {/* WERSJA MOBILE */}
                <img 
                   src={heroImageMobile} 
                   alt="Global Focused Logistics Mobile" 
                   className="block lg:hidden w-full aspect-video object-cover"
                   onError={(e) => {
                       e.currentTarget.style.display = 'none';
                   }}
                />

                {/* WERSJA DESKTOP - JESZCZE NIŻSZA */}
                {/* Zmieniono na aspect-[9/10] (0.9) - niższe niż 7/8 (0.875) */}
                <img 
                   src={heroImageDesktop} 
                   alt="Global Focused Logistics Desktop" 
                   className="hidden lg:block w-full aspect-[9/10] object-cover"
                   onError={(e) => {
                       e.currentTarget.style.display = 'none';
                   }}
                />

                {/* PASEK Z NAPISEM - TYLKO DESKTOP */}
                {/* Zmiany:
                   - bottom-6 left-6 (bliżej rogu)
                   - usunięty border-l-4 (czyste białe tło)
                   - whitespace-pre-line (obsługa nowej linii w tekście)
                */}
                <div className="hidden lg:block absolute bottom-6 left-6 bg-white px-8 py-5 shadow-md max-w-[70%] rounded-xl">
                  <p className="font-bold text-gray-900 text-sm tracking-wide leading-relaxed whitespace-pre-line">
                    {t.overlayText}
                  </p>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
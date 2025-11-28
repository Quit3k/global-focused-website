import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import type { Language } from '../App';
import logo from '../assets/logo.png';

interface FooterProps {
  language: Language;
  onNavigate: (sectionId: string) => void;
  // Placeholder na przyszłość, gdy zrobimy politykę prywatności
  onShowPrivacyPolicy: () => void;
}

export default function Footer({ language, onNavigate, onShowPrivacyPolicy }: FooterProps) {
  const year = new Date().getFullYear();

  const content = {
    pl: {
      slogan: 'Duże wolumeny. Globalne możliwości. Najlepsze ceny.\nTwój partner w handlu międzynarodowym.',
      menuTitle: 'Nawigacja',
      menuItems: ['O Firmie', 'Oferta', 'Partnerzy', 'Kontakt'],
      contactTitle: 'Kontakt',
      hoursTitle: 'Godziny otwarcia',
      hoursDays: 'Poniedziałek - Piątek',
      copyright: 'Wszystkie prawa zastrzeżone.',
      privacyPolicy: 'Polityka Prywatności',
      companyData: 'Dane Rejestrowe'
    },
    en: {
      slogan: 'High volumes. Global opportunities. Best prices.\nYour partner in international trade.',
      menuTitle: 'Navigation',
      menuItems: ['About Us', 'Offer', 'Partners', 'Contact'],
      contactTitle: 'Contact',
      hoursTitle: 'Opening Hours',
      hoursDays: 'Monday - Friday',
      copyright: 'All rights reserved.',
      privacyPolicy: 'Privacy Policy',
      companyData: 'Registration Data'
    },
    de: {
      slogan: 'Große Volumina. Globale Möglichkeiten. Beste Preise.\nIhr Partner im internationalen Handel.',
      menuTitle: 'Navigation',
      menuItems: ['Über Uns', 'Angebot', 'Partner', 'Kontakt'],
      contactTitle: 'Kontakt',
      hoursTitle: 'Öffnungszeiten',
      hoursDays: 'Montag - Freitag',
      copyright: 'Alle Rechte vorbehalten.',
      privacyPolicy: 'Datenschutzrichtlinie',
      companyData: 'Registrierungsdaten'
    }
  };

  const t = content[language];
  const navIds = ['about', 'services', 'partners', 'contact'];

  return (
    <footer className="bg-[#020B1C] text-white pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* GÓRNA CZĘŚĆ STOPKI (4 KOLUMNY) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 text-slate-400">
          
          {/* KOLUMNA 1: LOGO + SLOGAN + DANE REJESTROWE */}
          <div className="text-center lg:text-left">
            <div 
                className="inline-block cursor-pointer mb-6" 
                onClick={() => onNavigate('hero')}
            >
               <img 
                 src={logo} 
                 alt="Global Focused" 
                 className="h-10 w-auto object-contain brightness-0 invert" // Logo na biało dla kontrastu
                 onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = '<span class="text-2xl font-serif text-white font-bold">GLOBAL <span class="text-[#D4AF37]">FOCUSED</span></span>';
                 }}
               />
            </div>
            
            <p className="text-sm leading-relaxed text-slate-300 mb-6 whitespace-pre-line">
              {t.slogan}
            </p>

            {/* Dane rejestrowe (Ważne dla zaufania) */}
            <div className="text-xs text-slate-500 font-mono space-y-1 border-t border-white/10 pt-4">
                <p><strong className="text-slate-400">NIP:</strong> 8133934059</p>
                <p><strong className="text-slate-400">KRS:</strong> 0001174334</p>
                <p><strong className="text-slate-400">REGON:</strong> 541797258</p>
            </div>
          </div>

          {/* KOLUMNA 2: MENU */}
          <div className="text-center lg:pl-8">
            <h4 className="font-bold mb-6 text-lg text-white font-serif tracking-wide">{t.menuTitle}</h4>
            <ul className="space-y-3">
              {t.menuItems.map((item, index) => (
                <li key={index}>
                  <button 
                    onClick={() => onNavigate(navIds[index])} 
                    className="hover:text-[#D4AF37] transition-colors text-sm"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* KOLUMNA 3: KONTAKT */}
          <div className="text-center">
            <h4 className="font-bold mb-6 text-lg text-white font-serif tracking-wide">{t.contactTitle}</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex flex-col items-center">
                <MapPin size={20} className="text-[#D4AF37] mb-2" />
                <span>Unii Lubelskiej 2 / 4</span>
                <span>35-016 Rzeszów, Polska</span>
              </li>
              <li className="flex flex-col items-center">
                <Phone size={20} className="text-[#D4AF37] mb-2" />
                <a href="tel:+48571795075" className="hover:text-[#D4AF37] transition-colors">
                  +48 571 795 075
                </a>
              </li>
              <li className="flex flex-col items-center">
                <Mail size={20} className="text-[#D4AF37] mb-2" />
                <a href="mailto:biuro@globalfocused.com" className="hover:text-[#D4AF37] transition-colors">
                  biuro@globalfocused.com
                </a>
              </li>
            </ul>
          </div>

          {/* KOLUMNA 4: GODZINY OTWARCIA (Bez Social Mediów) */}
          <div className="text-center lg:text-right">
            <h4 className="font-bold mb-6 text-lg text-white font-serif tracking-wide">{t.hoursTitle}</h4>
            <div className="flex flex-col items-center lg:items-end space-y-2 text-sm">
                <Clock size={20} className="text-[#D4AF37] mb-2 lg:hidden" />
                <p className="font-semibold text-slate-300">{t.hoursDays}</p>
                <p>8:00 - 16:00</p>
                <p className="text-xs text-[#D4AF37] mt-2">(Obsługa kontraktów 24/7)</p>
            </div>
          </div>
        </div>

        {/* DOLNY PASEK (COPYRIGHT) */}
        <div className="border-t border-white/10 pt-8 text-center text-slate-500 text-xs flex flex-col md:flex-row justify-between items-center gap-4">
          <p>
            © {year} GLOBAL FOCUSED SP. Z O.O. {t.copyright}
          </p>
          <button 
            onClick={onShowPrivacyPolicy} 
            className="hover:text-[#D4AF37] transition-colors underline decoration-slate-700 underline-offset-4"
          >
            {t.privacyPolicy}
          </button>
        </div>
      </div>
    </footer>
  );
}
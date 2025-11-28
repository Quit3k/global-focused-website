import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import type { Language } from '../App';
import logo from '../assets/logo.png';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (sectionId: string) => void;
}

export default function Header({ language, onLanguageChange, onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPhoneVisible, setIsPhoneVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      setIsPhoneVisible(false); // Ukryj numer jak scrollujemy
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const content = {
    pl: {
      nav: ['O FIRMIE', 'USŁUGI', 'WSPÓŁPRACA', 'KONTAKT'],
      cta: 'ZADZWOŃ'
    },
    en: {
      nav: ['ABOUT US', 'SERVICES', 'PARTNERSHIP', 'CONTACT'],
      cta: 'CALL US'
    },
    de: {
      nav: ['ÜBER UNS', 'DIENSTLEISTUNGEN', 'ZUSAMMENARBEIT', 'KONTAKT'],
      cta: 'ANRUFEN'
    }
  };

  const navIds = ['about', 'services', 'stats', 'contact'];
  const currentContent = content[language];
  const phoneNumber = "571 795 075";
  const formattedPhone = "+48 571 795 075";

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white shadow-md py-4' 
          : 'bg-white py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="flex items-center justify-between">
          
          {/* LOGO - ZMNIEJSZONE OPTYMALNIE */}
          <div 
            className="flex-shrink-0 cursor-pointer" 
            onClick={() => onNavigate('hero')}
          >
            <img 
              src={logo} 
              alt="Global Focused Logo" 
              // Zmieniono na h-12 md:h-16 (pośredni rozmiar)
              className="h-12 md:h-16 w-auto object-contain transition-all duration-300" 
              onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerHTML = '<span class="text-3xl font-serif text-black font-bold">GLOBAL<span class="text-[#D4AF37]">FOCUSED</span></span>';
              }}
            />
          </div>

          {/* NAV DESKTOP */}
          <nav className="hidden lg:flex items-center space-x-8">
            {currentContent.nav.map((item, index) => (
              <button
                key={index}
                onClick={() => onNavigate(navIds[index])}
                className="text-sm font-semibold text-black hover:text-[#D4AF37] transition-colors"
              >
                {item}
              </button>
            ))}
          </nav>

          {/* PRAWA STRONA - DESKTOP */}
          <div className="hidden lg:flex items-center space-x-6">
            
            {/* Języki */}
            <div className="flex items-center space-x-3 text-xs font-bold text-gray-400">
              {(['pl', 'en', 'de'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => onLanguageChange(lang)}
                  className={`uppercase transition-colors hover:text-black ${
                    language === lang ? 'text-[#D4AF37] scale-110' : ''
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            {/* PRZYCISK ZADZWOŃ - TOGGLE */}
            <button
              onClick={() => setIsPhoneVisible(!isPhoneVisible)}
              className="bg-[#D4AF37] text-white px-6 py-3 rounded-full font-bold text-sm tracking-wide hover:bg-[#b5952f] transition-colors flex items-center justify-center min-w-[140px] shadow-lg shadow-[#D4AF37]/30"
            >
              {isPhoneVisible ? (
                // Stan otwarty - pokazuje numer (kliknięcie chowa)
                <span>{formattedPhone}</span>
              ) : (
                // Stan zamknięty - pokazuje ikonę i tekst (kliknięcie pokazuje numer)
                <div className="flex items-center space-x-2">
                   <Phone size={16} fill="currentColor" />
                   <span>{currentContent.cta}</span>
                </div>
              )}
            </button>
          </div>

          {/* MOBILE HAMBURGER */}
          <div className="lg:hidden flex items-center gap-4">
            <span className="text-[#D4AF37] font-bold uppercase text-sm">{language}</span>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="text-black hover:text-[#D4AF37] transition-colors"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU - WYSUWANE */}
      <div 
        className={`absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 lg:hidden flex flex-col items-center gap-6 py-8 transform transition-all duration-300 origin-top ${
          isMenuOpen 
            ? 'opacity-100 scale-y-100 visible' 
            : 'opacity-0 scale-y-0 invisible'
        }`}
      >
        {currentContent.nav.map((item, index) => (
          <button
            key={index}
            onClick={() => {
              onNavigate(navIds[index]);
              setIsMenuOpen(false);
            }}
            className="text-lg font-bold text-black hover:text-[#D4AF37]"
          >
            {item}
          </button>
        ))}
        
        {/* Na mobile to jest LINK <a>, więc od razu dzwoni */}
        <a 
          href={`tel:+48${phoneNumber.replace(/\s/g, '')}`} 
          className="bg-[#D4AF37] text-white px-8 py-3 rounded-full font-bold text-base shadow-lg"
        >
            {currentContent.cta}
        </a>

        <div className="flex space-x-6 mt-2">
           {(['pl', 'en', 'de'] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => { 
                  onLanguageChange(lang); 
                }}
                className={`text-lg uppercase w-10 h-10 flex items-center justify-center rounded-full font-bold ${language === lang ? 'text-[#D4AF37] border-2 border-[#D4AF37]' : 'text-gray-400'}`}
              >
                {lang}
              </button>
           ))}
        </div>
      </div>
    </header>
  );
}
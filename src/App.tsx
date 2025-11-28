import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import TrustedPartners from './components/StatsLogoBar';
import CompanyMission from './components/CompanyMission';
import CompanyStats from './components/CompanyStats'; // <--- IMPORT
import TestimonialsMarquee from './components/TestimonialsMarquee';
import Footer from './components/Footer';
import Contact from './components/Contact';

export type Language = 'pl' | 'en' | 'de';

function App() {
  const [language, setLanguage] = useState<Language>('pl');

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleShowPrivacy = () => {
    console.log("Pokaż politykę prywatności");
  };

  return (
    <div className="min-h-screen bg-white text-[#020B1C] font-sans selection:bg-[#D4AF37] selection:text-white flex flex-col">
      
      <Header 
        language={language} 
        onLanguageChange={setLanguage}
        onNavigate={handleNavigate} 
      />

      <main className="flex-grow">
        <Hero id="hero" language={language} onNavigate={handleNavigate} />
        
        <Services id="services" language={language} onNavigate={handleNavigate} />
        
        <WhyUs id="why-us" language={language} onNavigate={handleNavigate} />

        <TrustedPartners id="partners" language={language} />
        
        <CompanyMission id="about" language={language} />

        {/* ZMIANA: Sekcja Liczby (Animowana) */}
        <CompanyStats id="stats" language={language} />
        
        <TestimonialsMarquee id="testimonials" language={language} />
        
        <Contact 
          id="contact" 
          language={language} 
          onShowPrivacyPolicy={handleShowPrivacy}
        />
      </main>

      <Footer 
        language={language} 
        onNavigate={handleNavigate} 
        onShowPrivacyPolicy={handleShowPrivacy}
      />

    </div>
  );
}

export default App;
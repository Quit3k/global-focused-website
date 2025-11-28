import { useForm, ValidationError } from '@formspree/react';
import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, ArrowRight, CheckCircle } from 'lucide-react';
import type { Language } from '../App';

interface ContactProps {
  language: Language;
  id?: string;
  onShowPrivacyPolicy?: () => void;
}

export default function Contact({ language, id, onShowPrivacyPolicy }: ContactProps) {
  // UWAGA: Zarejestruj się na formspree.io, stwórz formularz i wklej tu swoje ID
  const [state, handleSubmitFormspree] = useForm("TUTAJ_WKLEJ_SWOJE_ID_FORMSPREE");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const content = {
    pl: {
      headline: 'POROZMAWIAJMY O BIZNESIE',
      subheadline: 'Masz pytania? Jesteśmy do Twojej dyspozycji.',
      form: {
        name: 'Imię i nazwisko / Firma',
        phone: 'Telefon',
        email: 'Adres e-mail',
        message: 'Twoja wiadomość',
        privacy: { part1: 'Akceptuję ', part2: 'Politykę Prywatności' },
        submit: 'WYŚLIJ WIADOMOŚĆ',
        success: 'Dziękujemy! Wiadomość została wysłana.',
        privacyAlert: 'Musisz zaakceptować politykę prywatności.',
      },
      contact: {
        address: 'Adres siedziby',
        phone: 'Telefon',
        email: 'E-mail',
        hours: 'Godziny pracy',
        hoursValue: 'Poniedziałek - Piątek, 8:00 - 16:00',
        directions: 'JAK DOJECHAĆ?',
      }
    },
    en: {
      headline: 'LET\'S TALK BUSINESS',
      subheadline: 'Have questions? We are at your disposal.',
      form: {
        name: 'Name / Company',
        phone: 'Phone',
        email: 'E-mail address',
        message: 'Your message',
        privacy: { part1: 'I accept the ', part2: 'Privacy Policy' },
        submit: 'SEND MESSAGE',
        success: 'Thank you! Message sent.',
        privacyAlert: 'You must accept the privacy policy.',
      },
      contact: {
        address: 'Headquarters',
        phone: 'Phone',
        email: 'E-mail',
        hours: 'Working hours',
        hoursValue: 'Monday - Friday, 8:00 AM - 4:00 PM',
        directions: 'GET DIRECTIONS',
      }
    },
    de: {
      headline: 'LASSEN SIE UNS ÜBER GESCHÄFTE SPRECHEN',
      subheadline: 'Haben Sie Fragen? Wir stehen Ihnen zur Verfügung.',
      form: {
        name: 'Name / Firma',
        phone: 'Telefon',
        email: 'E-Mail-Adresse',
        message: 'Ihre Nachricht',
        privacy: { part1: 'Ich akzeptiere die ', part2: 'Datenschutzrichtlinie' },
        submit: 'NACHRICHT SENDEN',
        success: 'Vielen Dank! Nachricht gesendet.',
        privacyAlert: 'Sie müssen die Datenschutzrichtlinie akzeptieren.',
      },
      contact: {
        address: 'Hauptsitz',
        phone: 'Telefon',
        email: 'E-Mail',
        hours: 'Arbeitszeiten',
        hoursValue: 'Montag - Freitag, 8:00 - 16:00',
        directions: 'ROUTE PLANEN',
      }
    }
  };

  const t = content[language];

  // Dane kontaktowe Global Focused
  const contactDetails = [
    { 
      icon: MapPin, 
      title: t.contact.address, 
      lines: ["Unii Lubelskiej 2 / 4", "35-016 Rzeszów, Polska"],
      href: "https://www.google.com/maps/search/?api=1&query=Unii+Lubelskiej+2+4+Rzeszow"
    },
    { 
      icon: Phone, 
      title: t.contact.phone, 
      lines: ["+48 571 795 075"], 
      href: "tel:+48571795075" 
    },
    { 
      icon: Mail, 
      title: t.contact.email, 
      lines: ["biuro@globalfocused.com"], 
      href: "mailto:biuro@globalfocused.com" 
    },
    { 
      icon: Clock, 
      title: t.contact.hours, 
      lines: [t.contact.hoursValue],
      href: null
    },
  ];

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!privacyAccepted) {
      alert(t.form.privacyAlert);
      return;
    }
    handleSubmitFormspree(e);
  };

  // --- KOLORY ---
  const corporateNavy = '#020B1C'; // Ciemny (do nagłówka głównego)
  const lighterNavy = '#1A365D';   // Jaśniejszy granat (dla formularza)
  const corporateGold = '#D4AF37'; // Złoto

  return (
    <section id={id} className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* NAGŁÓWEK */}
        <div className="text-center mb-16">
           <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-widest uppercase mb-4" style={{ color: corporateNavy }}>
             {t.headline}
           </h2>
           <div className="w-24 h-[3px] mx-auto mb-6" style={{ backgroundColor: corporateGold }}></div>
           <p className="text-slate-600 text-lg">
             {t.subheadline}
           </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-stretch mb-24">
          
          {/* KOLUMNA 1: DANE KONTAKTOWE */}
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12 flex flex-col border-t-4" style={{ borderColor: corporateGold }}>
            <div className="space-y-10">
              {contactDetails.map((item, index) => (
                <div key={index} className="flex items-start space-x-5 group">
                  {/* Ikona - ZŁOTA */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300 bg-slate-50" style={{ color: corporateGold }}>
                      <item.icon size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-sm uppercase tracking-wider mb-1" style={{ color: corporateNavy }}>{item.title}</p>
                    {item.lines.map((line, lineIndex) => (
                      item.href ? (
                        <a key={lineIndex} href={item.href} className="block text-slate-600 hover:text-[#D4AF37] transition-colors text-lg font-medium">
                          {line}
                        </a>
                      ) : (
                        <p key={lineIndex} className="text-slate-600 text-lg font-medium">{line}</p>
                      )
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex-grow min-h-[40px]"></div> 
            
            {/* PRZYCISK: Białe tło, Złota ramka, Złoty tekst */}
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Unii+Lubelskiej+2+4+Rzeszow" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="mt-8 w-full bg-white border-2 text-lg px-8 py-4 rounded-xl font-bold flex items-center justify-center space-x-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:bg-[#D4AF37] hover:text-white"
              style={{ borderColor: corporateGold, color: corporateGold }}
            >
              <span>{t.contact.directions}</span>
              <ArrowRight size={20} />
            </a>
          </div>

          {/* KOLUMNA 2: FORMULARZ */}
          {/* Border zmieniony na lighterNavy */}
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12 flex flex-col border-t-4" style={{ borderColor: lighterNavy }}>
            {state.succeeded ? (
              <div className="m-auto text-center animate-fade-in-up">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 bg-green-100 text-green-600">
                    <CheckCircle size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-2" style={{ color: lighterNavy }}>Wiadomość wysłana!</h3>
                <p className="text-slate-600">{t.form.success}</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="w-full flex flex-col h-full space-y-6">
                
                {/* Imię */}
                <div>
                  <label htmlFor="name" className="block text-sm font-bold mb-2 uppercase tracking-wide" style={{ color: lighterNavy }}>{t.form.name}</label>
                  <input id="name" type="text" name="name" required className="w-full px-4 py-4 border-2 border-slate-200 rounded-lg focus:border-[#D4AF37] focus:outline-none transition-colors bg-slate-50 focus:bg-white text-[#020B1C]"/>
                  <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-600 text-sm mt-1" />
                </div>

                {/* Email i Telefon */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-bold mb-2 uppercase tracking-wide" style={{ color: lighterNavy }}>{t.form.email}</label>
                        <input id="email" type="email" name="email" required className="w-full px-4 py-4 border-2 border-slate-200 rounded-lg focus:border-[#D4AF37] focus:outline-none transition-colors bg-slate-50 focus:bg-white text-[#020B1C]"/>
                        <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-600 text-sm mt-1" />
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-sm font-bold mb-2 uppercase tracking-wide" style={{ color: lighterNavy }}>{t.form.phone}</label>
                        <input id="phone" type="tel" name="phone" className="w-full px-4 py-4 border-2 border-slate-200 rounded-lg focus:border-[#D4AF37] focus:outline-none transition-colors bg-slate-50 focus:bg-white text-[#020B1C]"/>
                        <ValidationError prefix="Phone" field="phone" errors={state.errors} className="text-red-600 text-sm mt-1" />
                    </div>
                </div>

                {/* Wiadomość */}
                <div>
                  <label htmlFor="message" className="block text-sm font-bold mb-2 uppercase tracking-wide" style={{ color: lighterNavy }}>{t.form.message}</label>
                  <textarea id="message" name="message" required rows={4} className="w-full px-4 py-4 border-2 border-slate-200 rounded-lg focus:border-[#D4AF37] focus:outline-none transition-colors resize-none bg-slate-50 focus:bg-white text-[#020B1C]"/>
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-600 text-sm mt-1" />
                </div>

                <div className="flex-grow"></div> 

                {/* Checkbox i Przycisk */}
                <div className="mt-4 space-y-6">
                  <div className="flex items-center">
                    <input 
                        id="privacy" 
                        type="checkbox" 
                        checked={privacyAccepted} 
                        onChange={(e) => setPrivacyAccepted(e.target.checked)} 
                        className="h-5 w-5 text-[#D4AF37] border-gray-300 rounded focus:ring-[#D4AF37] cursor-pointer" 
                    />
                    <label htmlFor="privacy" className="ml-3 block text-sm text-slate-600 cursor-pointer select-none">
                      {t.form.privacy.part1}
                      <button type="button" onClick={onShowPrivacyPolicy} className="text-[#D4AF37] hover:underline font-bold">
                        {t.form.privacy.part2}
                      </button>
                    </label>
                  </div>

                  <button 
                    type="submit" 
                    disabled={state.submitting || !privacyAccepted} 
                    className="w-full text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center space-x-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    style={{ backgroundColor: corporateGold }}
                  >
                    <span>{t.form.submit}</span>
                    <Send size={20} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* MAPA GOOGLE - USUNIĘTO GRAYSCALE */}
        <div className="w-full h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-lg border border-slate-200 hover:shadow-2xl transition-all duration-500">
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2562.668576435034!2d22.0040859!3d50.0354456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473cfae46e804f55%3A0x6b44671425123456!2sUnii%20Lubelskiej%202%2C%2035-016%20Rzesz%C3%B3w!5e0!3m2!1spl!2spl!4v1716800000000!5m2!1spl!2spl" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Global Focused Office Map"
            ></iframe>
        </div>

      </div>
    </section>
  );
}
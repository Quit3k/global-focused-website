import { Check } from 'lucide-react';
import type { Language } from '../App';
import missionImage from '../assets/p6.png';

interface CompanyMissionProps {
  language: Language;
  id?: string;
}

export default function CompanyMission({ language, id }: CompanyMissionProps) {

  const content = {
    pl: {
      // Rozdzielamy tytuł, aby pokolorować tylko pierwsze słowo
      titleHighlight: 'Nasza Misja:',
      titleRest: '   Redefinicja Handlu Międzynarodowego',
      // Połączony tekst
      description: 'W Global Focused nie jesteśmy tylko pośrednikiem – jesteśmy architektem Twojego łańcucha dostaw. Naszą misją jest stworzenie najbardziej zaufanej i stabilnej platformy wymiany handlowej, która łączy rynki Wschodu i Zachodu bez zbędnego ryzyka. W świecie dynamicznych zmian geopolitycznych i logistycznych, stajemy się gwarantem ciągłości Twojego biznesu. Wykorzystujemy nasze wpływy, kapitał i relacje dyplomatyczne, aby dostarczać rozwiązania tam, gdzie inni widzą tylko bariery.',
      values: [
        'Partnerstwo Strategiczne – budujemy relacje na lata, nie na jedną transakcję.',
        'Totalna Przejrzystość – jasne procedury, brak ukrytych kosztów, pełen wgląd w proces.',
        'Bezkompromisowa Jakość – rygorystyczna selekcja produktów i fabryk.',
        'Bezpieczeństwo NATO – standardy ochrony transakcji rodem z sektora obronnego.',
        'Maksymalizacja Zysku – efekt skali, który przekłada się na Twoją marżę.'
      ]
    },
    en: {
      titleHighlight: 'Mission',
      titleRest: ': Redefining International Trade',
      description: 'At Global Focused, we are not just an intermediary – we are the architect of your supply chain. Our mission is to build the most trusted and stable trade platform connecting Eastern and Western markets without unnecessary risk. In a world of dynamic geopolitical and logistics changes, we become the guarantor of your business continuity. We leverage our influence, capital, and diplomatic relations to deliver solutions where others see only barriers.',
      values: [
        'Strategic Partnership – building relationships for years, not just one transaction.',
        'Total Transparency – clear procedures, no hidden costs, full process visibility.',
        'Uncompromising Quality – rigorous selection of products and factories.',
        'NATO-Grade Security – transaction protection standards from the defense sector.',
        'Profit Maximization – economies of scale that translate into your margin.'
      ]
    },
    de: {
      titleHighlight: 'Mission',
      titleRest: ': Neudefinition des Internationalen Handels',
      description: 'Bei Global Focused sind wir nicht nur Vermittler – wir sind der Architekt Ihrer Lieferkette. Unsere Mission ist es, die vertrauenswürdigste und stabilste Handelsplattform zu schaffen, die Ost- und Westmärkte ohne unnötiges Risiko verbindet. In einer Welt dynamischer geopolitischer und logistischer Veränderungen werden wir zum Garanten für Ihre Geschäftskontinuität. Wir nutzen unseren Einfluss und unsere diplomatischen Beziehungen.',
      values: [
        'Strategische Partnerschaft – Beziehungen für Jahre, nicht für eine Transaktion.',
        'Totale Transparenz – klare Verfahren, keine versteckten Kosten.',
        'Kompromisslose Qualität – strenge Auswahl von Produkten und Fabriken.',
        'NATO-Sicherheit – Transaktionsschutzstandards aus dem Verteidigungssektor.',
        'Gewinnmaximierung – Skaleneffekte, die sich in Ihrer Marge niederschlagen.'
      ]
    }
  };

  const t = content[language];

  return (
    <section id={id} className="py-20 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* PRAWA STRONA - ZDJĘCIE */}
          {/* Mobile: Pierwsze (order-1), Desktop: Drugie/Prawe (lg:order-2) */}
          <div className="relative w-full order-1 lg:order-2">
            
            {/* Ozdobna ramka pod spodem (przesunięta) - tylko Desktop */}
            <div className="absolute top-4 -right-4 w-full h-full border-2 border-[#D4AF37] rounded-xl z-0 hidden lg:block"></div>
            
            {/* Kontener zdjęcia */}
            <div className="relative rounded-xl overflow-hidden shadow-2xl z-10">
               {/* Aspect ratio: Pionowe (3/4) na desktopie, trochę niższe (4/5) na mobile */}
               <img 
                 src={missionImage} 
                 alt="Global Focused Mission" 
                 className="w-full aspect-[4/5] lg:aspect-[3/4] object-cover transition-transform duration-700 hover:scale-105"
                 onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = '<div class="w-full h-96 bg-gray-200 flex items-center justify-center text-gray-400">p6.png</div>';
                 }}
               />
               
               {/* Subtelny gradient od dołu */}
               <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
            </div>
          </div>

          {/* LEWA STRONA - TREŚĆ */}
          {/* Mobile: Drugie (order-2), Desktop: Pierwsze/Lewe (lg:order-1) */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            
            {/* Tytuł ze Złotą "Misją" */}
            <h2 className="text-3xl lg:text-5xl font-serif font-bold text-[#020B1C] mb-8 leading-tight">
              <span className="text-[#D4AF37]">{t.titleHighlight}</span>
              <span>{t.titleRest}</span>
            </h2>

            {/* Opis - Jeden blok tekstu */}
            <p className="text-slate-600 text-lg leading-relaxed mb-10">
              {t.description}
            </p>

            {/* Lista Wartości */}
            <div className="space-y-4">
              {t.values.map((value, index) => (
                <div key={index} className="flex items-start group">
                  {/* Ikona */}
                  <div className="flex-shrink-0 mt-1 w-6 h-6 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mr-4 group-hover:bg-[#D4AF37] transition-colors duration-300">
                    <Check size={14} className="text-[#D4AF37] stroke-[3] group-hover:text-white transition-colors duration-300" />
                  </div>
                  {/* Tekst */}
                  <span className="text-base font-medium text-gray-800">
                    {value}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
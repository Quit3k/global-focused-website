import { 
  TrendingDown, 
  ShieldCheck, 
  Globe2, 
  Briefcase, 
  Landmark, 
  Check,
  ArrowRight
} from 'lucide-react';
import type { Language } from '../App';

import p1 from '../assets/p1.png';
import p2 from '../assets/p2.png';
import p3 from '../assets/p3.png';
import p4 from '../assets/p4.png';
import p5 from '../assets/p5.png';

interface WhyUsProps {
  language: Language;
  id?: string;
  onNavigate?: (id: string) => void; // Dodajemy onNavigate jako prop
}

// Jeśli nie przekazujemy onNavigate z góry w App.tsx (choć powinniśmy), 
// to tu jest fallback, ale w Twoim kodzie App.tsx onNavigate jest przekazywany.
// W App.tsx dodaj: <WhyUs id="why-us" language={language} onNavigate={handleNavigate} />

export default function WhyUs({ language, id, onNavigate }: WhyUsProps) {

  const content = {
    pl: {
      title: 'DLACZEGO WARTO Z NAMI WSPÓŁPRACOWAĆ?',
      desc: 'W Global Focused łączymy skalę działania z precyzją. Nasza przewaga wynika z twardych danych i unikalnych możliwości logistycznych.',
      buttonText: 'POROZMAWIAJMY O TWOIM BIZNESIE',
      items: [
        {
          icon: TrendingDown,
          title: 'Duże Wolumeny = Lepsze Ceny',
          intro: 'Dzięki operowaniu na poziomie zamówień hurtowych i wielokontenerowym, posiadamy realną możliwość:',
          points: [
            'Negocjacji cen bezpośrednio u producentów.',
            'Uzyskiwania cen niższych nawet o kilkadziesiąt procent.',
            'Unikania dodatkowych prowizji w łańcuchu dostaw.',
            'Gwarancji stałych cen przy długofalowej współpracy.'
          ],
          image: p1
        },
        {
          icon: ShieldCheck,
          title: 'Bezpieczeństwo i Wiarygodność',
          intro: 'Firma działa wyłącznie ze zweryfikowanymi dostawcami. Każdy łańcuch dostaw jest monitorowany. Obsługując projekty NATO, przestrzegamy:',
          points: [
            'Najwyższych protokołów bezpieczeństwa.',
            'Międzynarodowych norm jakości (ISO/AQAP).',
            'Ścisłych zasad poufności i ochrony danych.',
            'Pełnej certyfikacji dokumentacji technicznej.'
          ],
          image: p2
        },
        {
          icon: Globe2,
          title: 'Globalne Możliwości',
          intro: 'Szeroka sieć partnerów handlowych na trzech kontynentach (Azja, Europa, Ameryka) pozwala nam na:',
          points: [
            'Szybkie pozyskanie dowolnego produktu z dowolnego rynku.',
            'Bezpośrednie negocjacje z fabrykami.',
            'Elastyczne dopasowanie logistyki (Sea/Air/Rail).',
            'Obsługę zamówień niestandardowych.'
          ],
          image: p3
        },
        {
          icon: Briefcase,
          title: 'Kompleksowa Obsługa Klienta',
          intro: 'Każdy projekt jest prowadzony przez dedykowanego opiekuna, który zarządza procesem od A do Z:',
          points: [
            'Analizuje Twoje potrzeby i dobiera dostawców.',
            'Negocjuje twarde warunki cenowe w Twoim imieniu.',
            'Organizuje odprawy celne i logistykę.',
            'Raportuje na bieżąco kolejne etapy realizacji.'
          ],
          image: p4
        },
        {
          icon: Landmark,
          title: 'Fundament Pewności',
          intro: 'Nasza siła to nie tylko logistyka, ale także stabilność i wartości, na których budujemy biznes:',
          points: [
            'Kapitał zakładowy 2,2 mln PLN gwarantujący płynność.',
            'Transparentność finansowa i prawna.',
            'Partnerstwo oparte na zaufaniu.',
            'Odpowiedzialność za towar od załadunku do dostawy.'
          ],
          image: p5
        }
      ]
    },
    en: {
      title: 'WHY PARTNER WITH US?',
      desc: 'At Global Focused, we combine scale with precision. Our advantage stems from hard data and unique logistical capabilities.',
      buttonText: 'LET\'S TALK BUSINESS',
      items: [
        {
          icon: TrendingDown,
          title: 'Large Volumes = Better Prices',
          intro: 'By operating at a wholesale level, we have the real ability to:',
          points: ['Negotiate prices directly.', 'Obtain lower prices.', 'Avoid commissions.', 'Guarantee fixed prices.'],
          image: p1
        },
        {
          icon: ShieldCheck,
          title: 'Security & Credibility',
          intro: 'We work only with verified suppliers. Serving NATO projects, we adhere to:',
          points: ['Highest security protocols.', 'International quality standards.', 'Strict confidentiality.', 'Full certification.'],
          image: p2
        },
        {
          icon: Globe2,
          title: 'Global Capabilities',
          intro: 'A wide network of partners allows us to:',
          points: ['Quickly source products.', 'Negotiate directly.', 'Flexibly adjust logistics.', 'Handle custom orders.'],
          image: p3
        },
        {
          icon: Briefcase,
          title: 'Comprehensive Service',
          intro: 'Each project is led by a dedicated manager who:',
          points: ['Analyzes needs.', 'Negotiates terms.', 'Organizes logistics.', 'Reports progress.'],
          image: p4
        },
        {
          icon: Landmark,
          title: 'Foundation of Certainty',
          intro: 'Our strength is stability:',
          points: ['Share capital of 2.2M PLN.', 'Financial transparency.', 'Trusted partnership.', 'Full responsibility.']
        }
      ]
    },
    de: {
      title: 'WARUM MIT UNS ZUSAMMENARBEITEN?',
      desc: 'Wir verbinden Skaleneffekte mit Präzision.',
      buttonText: 'LASSEN SIE UNS ÜBER IHR GESCHÄFT SPRECHEN',
      items: [
        {
          icon: TrendingDown,
          title: 'Große Mengen = Bessere Preise',
          intro: 'Durch Großhandel haben wir die Möglichkeit:',
          points: ['Direkt zu verhandeln.', 'Niedrigere Preise zu erzielen.', 'Provisionen zu vermeiden.', 'Festpreise zu garantieren.'],
          image: p1
        },
        {
          icon: ShieldCheck,
          title: 'Sicherheit & Glaubwürdigkeit',
          intro: 'Wir arbeiten nur mit verifizierten Lieferanten:',
          points: ['Sicherheitsprotokolle.', 'Qualitätsstandards.', 'Vertraulichkeit.', 'Zertifizierung.'],
          image: p2
        },
        {
          icon: Globe2,
          title: 'Globale Möglichkeiten',
          intro: 'Ein breites Partnernetzwerk ermöglicht uns:',
          points: ['Schnelle Beschaffung.', 'Direkte Verhandlungen.', 'Flexible Logistik.', 'Spezialaufträge.'],
          image: p3
        },
        {
          icon: Briefcase,
          title: 'Umfassender Service',
          intro: 'Ein dedizierter Manager:',
          points: ['Analysiert Bedürfnisse.', 'Verhandelt Bedingungen.', 'Organisiert Logistik.', 'Berichtet Fortschritte.'],
          image: p4
        },
        {
          icon: Landmark,
          title: 'Fundament der Gewissheit',
          intro: 'Unsere Stärke ist Stabilität:',
          points: ['Stammkapital 2,2 Mio. PLN.', 'Transparenz.', 'Vertrauen.', 'Verantwortung.']
        }
      ]
    }
  };

  const t = content[language];
  const corporateNavy = '#020B1C';
  const corporateGold = '#D4AF37';

  return (
    <section id={id} className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* NAGŁÓWEK */}
        <div className="text-center mb-24">
          {/* ZMIANA: Tytuł na złoto (#D4AF37) */}
          <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-wide text-[#D4AF37] uppercase mb-6">
            {t.title}
          </h2>
          <p className="max-w-3xl mx-auto text-slate-600 text-lg leading-relaxed mb-8">
            {t.desc}
          </p>
          <div className="w-24 h-[3px] mx-auto bg-[#1B365D]"></div>
        </div>

        {/* TIMELINE CONTAINER */}
        <div className="relative">
          
          {/* Centralna Linia */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-slate-200 -translate-x-1/2"></div>

          {/* Kontener Kart */}
          <div className="relative">
            {t.items.map((item, index) => {
              const isEven = index % 2 === 0;
              const numberString = (index + 1).toString().padStart(2, '0');

              return (
                <div 
                    key={index} 
                    className={`
                        flex flex-col lg:flex-row items-stretch w-full mb-16 lg:mb-0
                        ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}
                        ${index > 0 ? 'lg:-mt-52' : ''} 
                    `}
                    style={{ position: 'relative', zIndex: index + 1 }} 
                >
                  
                  {/* CZĘŚĆ 1: KAFELEK */}
                  <div className="w-full lg:w-[45%] mb-8 lg:mb-0">
                    {/* ZMIANA: Border bardziej złoty (30% widoczności domyślnie, 100% na hover) */}
                    <div className="group bg-white border border-[#D4AF37]/30 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:border-[#D4AF37] transition-all duration-500 hover:-translate-y-1 flex flex-col h-full relative">
                        
                        {/* ZDJĘCIE (GÓRA, 16:9) */}
                        <div className="w-full aspect-video relative overflow-hidden">
                            <img 
                                src={item.image} 
                                alt={item.title} 
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                    e.currentTarget.parentElement!.style.backgroundColor = '#f1f5f9';
                                }}
                            />
                            <div className="absolute inset-0 bg-[#020B1C]/10 group-hover:bg-transparent transition-colors duration-500"></div>
                        </div>

                        {/* TREŚĆ (DÓŁ) */}
                        <div className="p-8 flex flex-col relative overflow-hidden flex-grow bg-white">
                            
                            {/* Watermark w tle */}
                            <span className="absolute -bottom-6 -right-6 text-[8rem] font-black text-slate-50 opacity-100 select-none z-0 leading-none font-serif" style={{ color: '#F8FAFC' }}>
                                {numberString}
                            </span>

                            <div className="relative z-10">
                                {/* HEADER KARTY */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 flex-shrink-0 rounded-full bg-[#1B365D] flex items-center justify-center shadow-sm ring-1 ring-white/10">
                                        <item.icon className="text-[#D4AF37]" size={24} />
                                    </div>
                                    <h3 className="text-xl font-bold text-[#1B365D] group-hover:text-[#D4AF37] transition-colors leading-tight">
                                        {item.title}
                                    </h3>
                                </div>

                                <p className="text-slate-700 text-sm font-semibold mb-4 leading-relaxed">
                                    {item.intro}
                                </p>

                                <ul className="space-y-2">
                                    {item.points && item.points.map((point, i) => (
                                        <li key={i} className="flex items-start text-sm text-slate-600 leading-relaxed">
                                            <Check className="w-4 h-4 text-[#D4AF37] mt-1 mr-2 flex-shrink-0" strokeWidth={3} />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                  </div>

                  {/* CZĘŚĆ 2: KROPKA NA OSI */}
                  <div className="hidden lg:flex w-[10%] justify-center items-start relative h-full pt-64">
                     <div className="w-6 h-6 rounded-full bg-white border-4 border-[#D4AF37] shadow-[0_0_0_4px_rgba(255,255,255,1)] z-10 flex items-center justify-center">
                        <div className="w-2 h-2 bg-[#020B1C] rounded-full"></div>
                     </div>
                  </div>

                  {/* CZĘŚĆ 3: BALANS */}
                  <div className="w-full lg:w-[45%] hidden lg:block"></div>

                </div>
              );
            })}
          </div>

          {/* NOWY PRZYCISK KOŃCOWY */}
          {/* Dodaję duży mt-32, aby odsunąć go od ostatniego kafelka (który jest podciągnięty do góry) */}
          <div className="mt-20 lg:mt-32 flex justify-center relative z-20">
             <button 
                onClick={() => onNavigate && onNavigate('contact')}
                className="group relative bg-[#D4AF37] hover:bg-[#b5952f] text-white font-bold py-5 px-12 rounded-full shadow-xl hover:shadow-[0_10px_30px_-10px_rgba(212,175,55,0.5)] transition-all duration-300 flex items-center gap-3 transform hover:-translate-y-1"
             >
                <span className="tracking-widest text-sm md:text-base uppercase">{t.buttonText}</span>
                <div className="bg-white/20 p-2 rounded-full group-hover:bg-white/30 transition-colors">
                    <ArrowRight size={20} className="text-white" />
                </div>
             </button>
          </div>

        </div>
      </div>
    </section>
  );
}
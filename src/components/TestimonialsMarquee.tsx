import { Star, Quote } from 'lucide-react';
import type { Language } from '../App';

interface TestimonialsMarqueeProps {
  language: Language;
  id?: string;
}

export default function TestimonialsMarquee({ language, id }: TestimonialsMarqueeProps) {

  // Baza opinii podzielona na języki
  const reviewsData = {
    pl: [
      {
        name: 'Marek Wiśniewski',
        role: 'Właściciel Firmy Transportowej',
        date: '14.11.2024',
        text: 'Współpraca na najwyższym poziomie. Importujemy elektronikę od lat, ale dopiero tutaj czuję pełne bezpieczeństwo transakcji. Towar zawsze na czas.',
        stars: 5
      },
      {
        name: 'Anna Kowalczyk',
        role: 'Dyrektor ds. Zakupów',
        date: '02.11.2024',
        text: 'Kluczowa była dla nas stała cena przy dużym wolumenie. Global Focused wynegocjował warunki, których nikt inny nie mógł nam dać. Pełna transparentność.',
        stars: 5
      },
      {
        name: 'Piotr Nowicki',
        role: 'Kierownik Logistyki',
        date: '28.10.2024',
        text: 'Rzetelność i terminowość – to słowa klucze. W tej branży opóźnienia to straty, a z nimi śpię spokojnie. Jeden telefon do opiekuna załatwia sprawę.',
        stars: 5
      },
      {
        name: 'Krzysztof Zając',
        role: 'Prezes Zarządu',
        date: '15.10.2024',
        text: 'Bałem się o jakość towaru przy tak dużej partii, ale raport z kontroli, który dostałem przed wysyłką, był perfekcyjny. Wszystko zgodne ze specyfikacją.',
        stars: 5
      },
      {
        name: 'Tomasz Lewandowski',
        role: 'Dyrektor Operacyjny',
        date: '05.10.2024',
        text: 'Obsługa kontraktów rządowych wymaga dyskrecji i precyzji. Ta firma to rozumie. Dokumentacja celna zawsze bezbłędna. Polecam profesjonalistom.',
        stars: 5
      },
      {
        name: 'Ewa Dąbrowska',
        role: 'Manager Łańcucha Dostaw',
        date: '22.09.2024',
        text: 'Zaskoczyła mnie szybkość działania. Od zapytania do oferty minęły godziny, a towar z Azji był u nas szybciej niż zakładał optymistyczny scenariusz.',
        stars: 5
      },
      {
        name: 'Rafał Kamiński',
        role: 'Właściciel Hurtowni',
        date: '10.09.2024',
        text: 'Szukałem partnera, a nie pośrednika. Tutaj czuję, że gramy do jednej bramki. Pomogli mi zoptymalizować koszty transportu morskiego.',
        stars: 5
      },
      {
        name: 'Michał Zieliński',
        role: 'Szef Działu Importu',
        date: '01.09.2024',
        text: 'Profesjonalizm w każdym calu. Kontakt z opiekunem o każdej porze, jasne zasady i brak ukrytych kosztów. Tak się buduje zaufanie w B2B.',
        stars: 5
      },
      {
        name: 'Adam Szymański',
        role: 'Dyrektor Handlowy',
        date: '18.08.2024',
        text: 'Realizowaliśmy nietypowe zamówienie pod presją czasu. Dali radę tam, gdzie inni rozkładali ręce. Pełna rekomendacja dla Global Focused.',
        stars: 5
      },
      {
        name: 'Paweł Woźniak',
        role: 'General Manager',
        date: '05.08.2024',
        text: 'Solidny partner biznesowy. Doceniam ich podejście do procedur bezpieczeństwa i weryfikacji dostawców. Zero ryzyka.',
        stars: 5
      }
    ],
    en: {
      items: [
        {
          name: 'James O’Connor',
          role: 'Supply Chain Director',
          date: '12.11.2024',
          text: 'Exceptional service regarding multimodal transport. They handled a complex shipment from Shenzhen to Rotterdam without a single glitch. Reliability is their middle name.',
          stars: 5
        },
        {
          name: 'Sarah Mitchell',
          role: 'Head of Procurement',
          date: '08.11.2024',
          text: 'We needed a partner capable of handling high-volume electronics orders securely. Global Focused delivered beyond expectations. Quality control was impeccable.',
          stars: 5
        },
        {
          name: 'Robert Chang',
          role: 'CEO',
          date: '30.10.2024',
          text: 'Transparency and speed. Those are the two things I value most, and they delivered both. The pricing structure was clear, and logistics were handled perfectly.',
          stars: 5
        },
        {
          name: 'Michael Henderson',
          role: 'Logistics Manager',
          date: '21.10.2024',
          text: 'Dealing with customs documentation used to be a nightmare for us. Global Focused took that burden off our shoulders completely. Highly recommended.',
          stars: 5
        },
        {
          name: 'David Smith',
          role: 'Operations Executive',
          date: '14.10.2024',
          text: 'A trustworthy partner for government contracts. They understand the strict protocols and compliance requirements involved in our sector.',
          stars: 5
        },
        {
          name: 'Jennifer Wu',
          role: 'Import Specialist',
          date: '05.10.2024',
          text: 'Fast communication and real problem-solving skills. When we faced a supply crunch, they found an alternative source within 24 hours.',
          stars: 5
        },
        {
          name: 'Richard Evans',
          role: 'Managing Director',
          date: '25.09.2024',
          text: 'We have been working with them for over a year now. Consistent pricing and reliable delivery schedules make them our top choice.',
          stars: 5
        },
        {
          name: 'Thomas Anderson',
          role: 'Warehouse Owner',
          date: '12.09.2024',
          text: 'Great experience with bulk orders. The goods arrived perfectly packed and exactly as described. A truly professional B2B service.',
          stars: 5
        },
        {
          name: 'William Turner',
          role: 'Strategic Buyer',
          date: '01.09.2024',
          text: 'They bridge the gap between Asian manufacturers and European markets seamlessly. Their local presence and knowledge are invaluable.',
          stars: 5
        },
        {
          name: 'Charles Baker',
          role: 'VP of Operations',
          date: '20.08.2024',
          text: 'Security is paramount for our high-value cargo. Global Focused provides the peace of mind we need with their rigorous monitoring systems.',
          stars: 5
        }
      ]
    },
    de: {
      items: [
        {
          name: 'Thomas Müller',
          role: 'Logistikleiter',
          date: '10.11.2024',
          text: 'Wir haben einen zuverlässigen Partner für Großprojekte gesucht und gefunden. Sicherheit und Diskretion auf höchstem Niveau. Global Focused hält, was es verspricht.',
          stars: 5
        },
        {
          name: 'Andreas Schmidt',
          role: 'Geschäftsführer',
          date: '04.11.2024',
          text: 'Die Qualität der gelieferten Komponenten war einwandfrei. Der Bericht zur Qualitätskontrolle vor dem Versand hat uns viel Zeit und Ärger erspart.',
          stars: 5
        },
        {
          name: 'Stefan Weber',
          role: 'Einkaufsleiter',
          date: '29.10.2024',
          text: 'Pünktlichkeit ist für unsere Produktion entscheidend. Mit Global Focused gab es keine Verzögerungen. Die Kommunikation ist hervorragend.',
          stars: 5
        },
        {
          name: 'Hans Wagner',
          role: 'Betriebsleiter',
          date: '18.10.2024',
          text: 'Hervorragende Abwicklung der Zollformalitäten. Wir mussten uns um nichts kümmern. Ein echter "Rundum-sorglos"-Service für den Import.',
          stars: 5
        },
        {
          name: 'Klaus Becker',
          role: 'Supply Chain Manager',
          date: '09.10.2024',
          text: 'Faire Preise und transparente Kostenstruktur. Bei großen Volumen konnten wir dank ihrer Verhandlungen signifikante Einsparungen erzielen.',
          stars: 5
        },
        {
          name: 'Jürgen Hoffman',
          role: 'Inhaber',
          date: '28.09.2024',
          text: 'Endlich ein Partner, der die Anforderungen des deutschen Marktes versteht. Zertifikate, Normen, alles korrekt und vollständig.',
          stars: 5
        },
        {
          name: 'Michael Schulz',
          role: 'Leiter Import',
          date: '15.09.2024',
          text: 'Sehr professionelle Zusammenarbeit bei Regierungsprojekten. Diskretion und Sicherheit stehen hier an erster Stelle.',
          stars: 5
        },
        {
          name: 'Peter Koch',
          role: 'Handelsdirektor',
          date: '05.09.2024',
          text: 'Schnelle Reaktionszeiten und lösungsorientiertes Handeln. Auch bei unvorhergesehenen Problemen in der Lieferkette finden sie einen Weg.',
          stars: 5
        },
        {
          name: 'Uwe Richter',
          role: 'Strategischer Einkäufer',
          date: '22.08.2024',
          text: 'Die Flexibilität bei der Wahl der Transportmittel hat uns sehr geholfen. Luftfracht, wenn es schnell gehen muss, Seefracht für die Kosten.',
          stars: 5
        },
        {
          name: 'Frank Bauer',
          role: 'Geschäftsführender Gesellschafter',
          date: '10.08.2024',
          text: 'Eine solide Partnerschaft auf Augenhöhe. Global Focused ist für uns mehr als nur ein Dienstleister, sie sind Teil unseres Erfolgs.',
          stars: 5
        }
      ]
    }
  };

  const content = {
    pl: {
      title: 'GŁOS LIDERÓW BRANŻY',
      subtitle: 'Zaufanie buduje się latami, my potwierdzamy je każdym kontraktem.',
    },
    en: {
      title: 'VOICE OF INDUSTRY LEADERS',
      subtitle: 'Trust is built over years, we confirm it with every contract.',
    },
    de: {
      title: 'STIMME DER BRANCHENFÜHRER',
      subtitle: 'Vertrauen wird über Jahre aufgebaut, wir bestätigen es mit jedem Vertrag.',
    }
  };

  const t = content[language];
  
  // Wybór odpowiedniej tablicy opinii. Fallback do PL jeśli coś pójdzie nie tak (dla bezpieczeństwa typów).
  // W strukturze powyżej dla EN i DE użyłem klucza 'items', dla PL bezpośrednio tablicy, ujednolicam to poniżej w logice:
  const currentReviews = language === 'pl' ? reviewsData.pl : (language === 'en' ? reviewsData.en.items : reviewsData.de.items);

  // Dublujemy tablicę, żeby uzyskać efekt nieskończonej pętli bez przerw
  const duplicatedReviews = [...currentReviews, ...currentReviews];

  return (
    // TŁO: Bardzo delikatny, jasny granat/błękit (#F4F7FB)
    <section id={id} className="py-24 bg-[#F4F7FB] relative overflow-hidden">
      
      {/* Definicja animacji */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 80s linear infinite; /* Zwolniłem trochę do 80s, żeby dało się czytać */
        }
        /* Pauza po najechaniu myszką */
        .group:hover .animate-marquee {
          animation-play-state: paused;
        }
      `}</style>

      {/* NAGŁÓWEK */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16 text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#020B1C] tracking-wide mb-4 uppercase">
          {t.title}
        </h2>
        <div className="w-24 h-[3px] bg-[#D4AF37] mx-auto mb-6"></div>
        <p className="text-slate-500 text-lg">
          {t.subtitle}
        </p>
      </div>

      {/* KONTENER MARQUEE (Pełna szerokość) */}
      <div className="relative w-full group">
        
        {/* Maski gradientowe po bokach */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[#F4F7FB] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#F4F7FB] to-transparent z-10 pointer-events-none"></div>

        {/* Pasek z opiniami */}
        <div className="flex animate-marquee w-fit">
          {duplicatedReviews.map((review, index) => (
            // Pojedyncza karta opinii
            <div 
              key={index} 
              className="w-[350px] md:w-[450px] flex-shrink-0 mx-4"
            >
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 h-full flex flex-col relative hover:shadow-md transition-shadow duration-300">
                
                {/* Ikonka cytatu w tle */}
                <Quote className="absolute top-6 right-6 text-[#D4AF37]/10 w-12 h-12 rotate-180" />

                {/* Gwiazdki */}
                <div className="flex space-x-1 mb-4">
                  {[...Array(review.stars)].map((_, i) => (
                    <Star key={i} size={18} className="text-[#D4AF37] fill-[#D4AF37]" />
                  ))}
                </div>

                {/* Treść opinii */}
                <p className="text-slate-600 italic text-sm leading-relaxed mb-6 flex-grow">
                  "{review.text}"
                </p>

                {/* Autor */}
                <div className="flex items-center pt-4 border-t border-slate-100">
                  {/* Inicjał w kółku */}
                  <div className="w-10 h-10 rounded-full bg-[#020B1C] flex items-center justify-center text-[#D4AF37] font-bold text-sm mr-3 flex-shrink-0">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[#020B1C] font-bold text-sm">{review.name}</p>
                    <p className="text-[#D4AF37] text-xs font-semibold">{review.role}</p>
                  </div>
                  <div className="ml-auto text-slate-400 text-xs font-mono">
                    {review.date}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
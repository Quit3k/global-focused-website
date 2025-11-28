import { useState, useEffect, useRef } from 'react';
import { Landmark, Users, Package } from 'lucide-react';
import type { Language } from '../App';

interface CompanyStatsProps {
  language: Language;
  id?: string;
}

export default function CompanyStats({ language, id }: CompanyStatsProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const content = {
    pl: {
      title: 'GLOBAL FOCUSED W LICZBACH',
      stats: [
        { 
          value: 2200000, 
          suffix: '+', // Tu zostaje PLN (Kapitał)
          label: 'Kapitał Zakładowy', 
          desc: 'Gwarancja stabilności i płynności finansowej przy największych kontraktach.',
          icon: Landmark
        },
        { 
          value: 210, 
          suffix: '+', // Tu plus (Pracownicy)
          label: 'Zatrudnionych Pracowników', 
          desc: 'Zespół ekspertów logistyki, prawa i handlu międzynarodowego do Twojej dyspozycji.',
          icon: Users
        },
        { 
          value: 14000, 
          suffix: '+', // Tu plus (Produkty)
          label: 'Produktów w Ofercie', 
          desc: 'Szerokie portfolio elektroniki i komponentów dostępnych od ręki.',
          icon: Package
        }
      ]
    },
    en: {
      title: 'GLOBAL FOCUSED IN NUMBERS',
      stats: [
        { 
          value: 2200000, 
          suffix: '+', 
          label: 'Share Capital', 
          desc: 'Guarantee of stability and financial liquidity for the largest contracts.',
          icon: Landmark
        },
        { 
          value: 210, 
          suffix: '+', 
          label: 'Employees Hired', 
          desc: 'A team of logistics, law, and international trade experts at your disposal.',
          icon: Users
        },
        { 
          value: 14000, 
          suffix: '+', 
          label: 'Products in Offer', 
          desc: 'Wide portfolio of electronics and components available immediately.',
          icon: Package
        }
      ]
    },
    de: {
      title: 'GLOBAL FOCUSED IN ZAHLEN',
      stats: [
        { 
          value: 2200000, 
          suffix: '+', 
          label: 'Stammkapital', 
          desc: 'Garantie für Stabilität und Liquidität bei größten Verträgen.',
          icon: Landmark
        },
        { 
          value: 210, 
          suffix: '+', 
          label: 'Angestellte Mitarbeiter', 
          desc: 'Ein Team von Experten für Logistik, Recht und internationalen Handel.',
          icon: Users
        },
        { 
          value: 14000, 
          suffix: '+', 
          label: 'Produkte im Angebot', 
          desc: 'Breites Portfolio an Elektronik und Komponenten sofort verfügbar.',
          icon: Package
        }
      ]
    }
  };

  const t = content[language];

  // Komponent Licznika
  const Counter = ({ end, duration = 2000, suffix }: { end: number, duration?: number, suffix: string }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!isVisible) return;

      let start = 0;
      const increment = end / (duration / 16); 
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }, [isVisible, end, duration]);

    return (
      <span>
        {new Intl.NumberFormat('pl-PL').format(count)}
        <span className="text-[#D4AF37]">{suffix}</span>
      </span>
    );
  };

  return (
    // Tło jaśniejsze (#0F1E3D) zamiast bardzo ciemnego (#0A192F)
    <section 
        id={id} 
        ref={sectionRef}
        className="py-24 bg-[#0F1E3D] relative overflow-hidden border-t border-white/10"
    >
      {/* Tło dekoracyjne */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
         <div className="absolute top-0 left-1/7 w-[1px] h-full bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent"></div>
         <div className="absolute top-0 right-1/7 w-[1px] h-full bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* NAGŁÓWEK */}
        <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-[0.3em] text-[#D4AF37] uppercase mb-4 opacity-90">
                {t.title}
            </h2>
            <div className="w-16 h-[2px] bg-white/20 mx-auto"></div>
        </div>

        {/* GRID STATYSTYK */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 text-center">
            {t.stats.map((stat, index) => (
                <div key={index} className="group">
                    {/* Ikona - Tło trochę jaśniejsze od sekcji */}
                    <div className="w-16 h-16 mx-auto bg-[#1B2B4A] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ring-1 ring-white/10 group-hover:ring-[#D4AF37]">
                        <stat.icon className="text-[#D4AF37]" size={32} />
                    </div>

                    {/* Liczba */}
                    <div className="text-4xl lg:text-5xl font-serif font-bold text-white mb-4 tracking-tight">
                        <Counter end={stat.value} suffix={stat.suffix} />
                    </div>

                    {/* Label */}
                    <h3 className="text-[#D4AF37] font-bold text-sm tracking-widest uppercase mb-4">
                        {stat.label}
                    </h3>

                    {/* Opis - Biały/Jasnoszary dla kontrastu */}
                    <p className="text-slate-300 text-sm leading-relaxed max-w-xs mx-auto">
                        {stat.desc}
                    </p>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
}
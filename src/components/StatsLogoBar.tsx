import { 
  Building2, 
  ShoppingCart, 
  Truck, 
  RadioTower, 
  Landmark, 
  ShieldAlert, 
  Factory,
  Container, // Nowa ikona dla Importerów
  ShieldCheck, 
  Globe2, 
  Ship, 
  Plane,
  Anchor
} from 'lucide-react';
import type { Language } from '../App';

interface TrustedPartnersProps {
  language: Language;
  id?: string;
}

export default function TrustedPartners({ language, id }: TrustedPartnersProps) {

  const content = {
    pl: {
      title: 'DLA KOGO PRACUJEMY?',
      subtitle: 'Obsługujemy kluczowe sektory gospodarki i instytucje o znaczeniu strategicznym.',
      marqueeTitle: 'ZAUFALI NAM LIDERZY BRANŻY',
      sectors: [
        { icon: Building2, label: 'Hurtownie i Dystrybutorzy Elektroniki' },
        { icon: ShoppingCart, label: 'Sieci Detaliczne i Wielkopowierzchniowe' },
        { icon: Truck, label: 'Firmy Logistyczne i Zakupowe' },
        { icon: RadioTower, label: 'Operatorzy Telekomunikacyjni' },
        { icon: Landmark, label: 'Instytucje Międzynarodowe' },
        { icon: ShieldAlert, label: 'Projekty NATO i Wojsko' },
        // ROZDZIELONE KAFELKI:
        { icon: Factory, label: 'Producenci' },
        { icon: Container, label: 'Importerzy' },
      ]
    },
    en: {
      title: 'WHO DO WE WORK FOR?',
      subtitle: 'We serve key economic sectors and institutions of strategic importance.',
      marqueeTitle: 'TRUSTED BY INDUSTRY LEADERS',
      sectors: [
        { icon: Building2, label: 'Electronics Wholesalers & Distributors' },
        { icon: ShoppingCart, label: 'Retail Chains & Superstores' },
        { icon: Truck, label: 'Logistics & Purchasing Companies' },
        { icon: RadioTower, label: 'Telecommunication Operators' },
        { icon: Landmark, label: 'International Institutions' },
        { icon: ShieldAlert, label: 'NATO Projects & Military' },
        { icon: Factory, label: 'Manufacturers' },
        { icon: Container, label: 'Importers' },
      ]
    },
    de: {
      title: 'FÜR WEN ARBEITEN WIR?',
      subtitle: 'Wir bedienen wichtige Wirtschaftssektoren und Institutionen von strategischer Bedeutung.',
      marqueeTitle: 'VERTRAUT VON BRANCHENFÜHRERN',
      sectors: [
        { icon: Building2, label: 'Elektronikgroßhändler & Distributoren' },
        { icon: ShoppingCart, label: 'Einzelhandelsketten & Großmärkte' },
        { icon: Truck, label: 'Logistik- & Einkaufsunternehmen' },
        { icon: RadioTower, label: 'Telekommunikationsbetreiber' },
        { icon: Landmark, label: 'Internationale Institutionen' },
        { icon: ShieldAlert, label: 'NATO-Projekte & Militär' },
        { icon: Factory, label: 'Hersteller' },
        { icon: Container, label: 'Importeure' },
      ]
    }
  };

  const t = content[language];

  // Placeholder Logos dla paska na dole
  const partners = [
    { name: 'NATO SUPPORT', icon: ShieldCheck },
    { name: 'GLOBAL TECH', icon: Globe2 },
    { name: 'ASIAN TRADE', icon: Container },
    { name: 'ATLANTIC CARGO', icon: Ship },
    { name: 'AERO LOGISTICS', icon: Plane },
    { name: 'MARINE GROUP', icon: Anchor },
    { name: 'GOV SYSTEMS', icon: Building2 },
    // Powtórzenia dla płynności
    { name: 'NATO SUPPORT', icon: ShieldCheck },
    { name: 'GLOBAL TECH', icon: Globe2 },
    { name: 'ASIAN TRADE', icon: Container },
    { name: 'ATLANTIC CARGO', icon: Ship },
    { name: 'AERO LOGISTICS', icon: Plane },
    { name: 'MARINE GROUP', icon: Anchor },
    { name: 'GOV SYSTEMS', icon: Building2 },
  ];

  return (
    // ZMIANA TŁA: bg-[#0A192F] (Lżejszy, elegancki granat)
    <section id={id} className="py-24 bg-[#0A192F] relative overflow-hidden border-t border-white/5">
      
      {/* CSS Animation for Marquee */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* CZĘŚĆ 1: SEKTORY (DLA KOGO PRACUJEMY) */}
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
                {t.title}
            </h2>
            <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                {t.subtitle}
            </p>
        </div>

        {/* Grid Sektorów - TERAZ IDEALNE 8 (4 kolumny na desktopie) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {t.sectors.map((item, index) => (
                <div 
                    key={index} 
                    className="group p-6 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-[#D4AF37]/30 transition-all duration-300 flex flex-col items-center text-center h-full"
                >
                    {/* Ikona w kółku */}
                    <div className="w-14 h-14 rounded-full bg-[#1B365D] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 ring-1 ring-white/10 group-hover:ring-[#D4AF37]">
                        <item.icon className="text-[#D4AF37]" size={28} />
                    </div>
                    {/* Tekst */}
                    <span className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                        {item.label}
                    </span>
                </div>
            ))}
        </div>

        {/* SEPARATOR */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent mb-16"></div>

        {/* CZĘŚĆ 2: LOGO MARQUEE */}
        <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-[0.2em] text-[#D4AF37] uppercase opacity-80">
                {t.marqueeTitle}
            </p>
        </div>

        <div className="relative w-full overflow-hidden">
            {/* Maski gradientowe dopasowane do nowego tła (#0A192F) */}
            <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-[#0A192F] to-transparent z-10"></div>
            <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-[#0A192F] to-transparent z-10"></div>

            {/* Pasek przesuwny */}
            <div className="flex animate-scroll w-[200%]">
                {partners.map((partner, index) => (
                    <div key={index} className="flex-shrink-0 w-[14.28%] flex justify-center items-center px-6">
                        <div className="flex flex-col items-center opacity-30 hover:opacity-100 transition-opacity duration-300 cursor-default group">
                            <partner.icon size={48} className="text-white mb-3 group-hover:text-[#D4AF37] transition-colors" />
                            <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase hidden md:block">{partner.name}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
}
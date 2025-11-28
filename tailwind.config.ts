import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Zakładamy, że zaimportujesz np. 'Playfair Display' w index.css dla klasy 'serif'
        // i 'Inter' lub 'Lato' dla klasy 'sans'.
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        // Nasze niestandardowe kolory "Top Tier"
        corporate: {
          navy: '#020B1C',    // Bardzo ciemny granat, prawie czarny - tło
          blue: '#0F1E3D',    // Jaśniejszy granat - do sekcji
          gold: '#D4AF37',    // Klasyczne złoto
          goldLight: '#F3E5AB', // Rozjaśnione złoto do gradientów
          text: '#F8FAFC',    // Złamana biel do tekstu na ciemnym
          muted: '#94A3B8',   // Wyciszony tekst
        }
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #F3E5AB 50%, #D4AF37 100%)',
      }
    },
  },
  plugins: [],
}

export default config
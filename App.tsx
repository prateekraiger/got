import React, { useEffect } from 'react';
import { Hero } from './components/hero/Hero';
import { HouseSection } from './components/houses/HouseSection';
import { CharacterSection } from './components/characters/CharacterSection';
import { MapSection } from './components/map/MapSection';
import { CinematicPrelude } from './components/cinematic/CinematicPrelude';
import { Noise } from './components/ui/Noise';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { motion } from 'framer-motion';

const Content: React.FC = () => {
  const { accentColor } = useTheme();

  useEffect(() => {
    if (typeof window !== 'undefined' && window.Lenis) {
      const lenis = new window.Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: false,
        touchMultiplier: 2,
      });

      // Expose lenis instance globally for modal control
      window.lenis = lenis;

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      return () => {
        lenis.destroy();
        window.lenis = undefined;
      };
    }
  }, []);

  return (
    <main className="relative min-h-screen w-full bg-got-black text-slate-200 antialiased selection:text-black">
      <style>{`::selection { background: ${accentColor}; color: #000; }`}</style>
      <Noise />

      {/* Dynamic Navigation */}
      <nav className="fixed top-0 left-0 z-50 flex w-full justify-between px-8 py-6 mix-blend-difference">
        <motion.div
          animate={{ color: accentColor }}
          transition={{ duration: 0.8 }}
          className="font-serif text-xl font-bold tracking-widest"
        >
          WC.
        </motion.div>
        <div className="hidden gap-8 text-xs font-medium uppercase tracking-widest text-white md:flex">
          <motion.a
            href="#houses"
            whileHover={{ color: accentColor }}
            className="cursor-pointer transition-colors"
          >
            Houses
          </motion.a>
          <motion.a
            href="#characters"
            whileHover={{ color: accentColor }}
            className="cursor-pointer transition-colors"
          >
            Characters
          </motion.a>
          <motion.a
            href="#map"
            whileHover={{ color: accentColor }}
            className="cursor-pointer transition-colors"
          >
            Map
          </motion.a>
        </div>
      </nav>

      <Hero />
      <CinematicPrelude />
      <div id="houses">
        <HouseSection />
      </div>
      <div id="characters">
        <CharacterSection />
      </div>
      <div id="map">
        <MapSection />
      </div>

      <footer className="relative z-20 flex min-h-[50vh] flex-col items-center justify-center bg-[#030303] text-center border-t border-got-gold/10 overflow-hidden">
        {/* Footer Background Ambience */}
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5 pointer-events-none mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-radial from-got-gold/5 to-transparent opacity-20"></div>

        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1 }}
           className="relative z-10 flex flex-col items-center gap-6"
        >
          <div className="h-16 w-[1px] bg-gradient-to-b from-transparent via-got-gold to-transparent opacity-50 mb-4"></div>

          <h2 className="font-serif text-5xl md:text-7xl text-white tracking-tighter">
            VALAR <span className="text-got-gold italic">MORGHULIS</span>
          </h2>

          <p className="font-serif text-xl md:text-2xl text-got-silver opacity-60">
            Valar Dohaeris
          </p>

          <div className="mt-12 flex items-center gap-8 opacity-40 hover:opacity-100 transition-opacity duration-500">
             {['Stark', 'Lannister', 'Targaryen'].map(name => (
               <span key={name} className="text-xs font-sans uppercase tracking-[0.2em] cursor-pointer hover:text-got-gold transition-colors">
                 {name}
               </span>
             ))}
          </div>

          <p className="mt-20 font-sans text-[10px] text-white/20 uppercase tracking-widest">
            © 2026 Westeros Chronicles. The North Remembers.
          </p>
        </motion.div>
      </footer>
    </main>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <Content />
    </ThemeProvider>
  );
};

export default App;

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

      <footer className="relative z-20 flex h-[50vh] flex-col items-center justify-center bg-black text-center border-t border-white/10">
        <motion.h2
          animate={{ color: accentColor }}
          transition={{ duration: 1 }}
          className="font-serif text-4xl opacity-50"
        >
          Valar Morghulis
        </motion.h2>
        <p className="mt-4 font-sans text-xs text-white/30 uppercase tracking-widest">All men must die</p>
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

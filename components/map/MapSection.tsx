import React from 'react';
import { motion } from 'framer-motion';

export const MapSection: React.FC = () => {
  return (
    <section className="relative w-full h-screen bg-[#1a1a1a] overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 opacity-50 bg-[url('/noise.png')] pointer-events-none"></div>

      <div className="relative z-10 text-center">
        <h2 className="text-4xl md:text-6xl font-serif text-[#d4af37] mb-8">The Known World</h2>
        <div className="relative w-[80vw] h-[60vh] md:w-[60vw] md:h-[70vh] mx-auto border-4 border-[#d4af37]/30 rounded-lg overflow-hidden shadow-2xl bg-black">
          <img
            src="/images/map/westeros.png"
            alt="Map of Westeros"
            className="w-full h-full object-cover sepia-[.5] brightness-75 hover:scale-110 transition-transform duration-[3s]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/80 pointer-events-none"></div>

          <div className="absolute bottom-8 left-0 w-full text-center">
            <p className="text-white/60 font-serif italic">"The map is not the territory."</p>
          </div>
        </div>
      </div>
    </section>
  );
};

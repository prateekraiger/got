import React, { useEffect, useRef } from 'react';
import { motion, useTransform, useInView, MotionValue } from 'framer-motion';
import { House } from '../../types';
import { useTheme } from '../../context/ThemeContext';

interface HouseCardProps {
  house: House;
  index: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

export const HouseCard: React.FC<HouseCardProps> = ({ house, index, progress, range, targetScale }) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.5 });
  const { setAccentColor } = useTheme();
  // const shouldReduceMotion = useReducedMotion(); // Unused for now in this design

  const scale = useTransform(progress, range, [1, targetScale]);
  // Parallax for image inside card
  const imageY = useTransform(progress, range, ['0%', '20%']);

  // Update global theme when this card is in focus
  useEffect(() => {
    if (isInView) {
      setAccentColor(house.colors.accent);
    }
  }, [isInView, house.colors.accent, setAccentColor]);

  return (
    <div ref={containerRef} className="sticky top-0 flex h-screen items-center justify-center p-4 md:p-10">
      <motion.div
        style={{
          scale,
          top: `calc(-5vh + ${index * 25}px)`
        }}
        className="relative flex h-[85vh] w-full max-w-6xl flex-col bg-[#080808] border border-got-gold/20 shadow-2xl overflow-hidden group"
      >
        {/* Cinematic Background Image with Parallax */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div style={{ y: imageY }} className="absolute inset-0 h-[120%] w-full">
            <img
              src={house.image}
              alt={house.name}
              className="h-full w-full object-cover opacity-30 grayscale-[50%] transition-all duration-[1.5s] ease-out group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-50"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/40 to-transparent" />

          {/* Noise Texture Overlay */}
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }} />
        </div>

        {/* Huge Watermark Sigil */}
        <div className="absolute top-1/2 -right-20 -translate-y-1/2 text-[20rem] md:text-[30rem] opacity-5 mix-blend-overlay font-serif pointer-events-none select-none text-white rotate-12 transition-transform duration-1000 group-hover:rotate-0 group-hover:opacity-10">
          {house.sigil}
        </div>

        {/* Content Container */}
        <div className="relative z-10 flex flex-col justify-between h-full p-8 md:p-16">

          {/* Header: Sigil & Name */}
          <div className="flex flex-col items-start gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-8xl text-got-gold drop-shadow-lg"
            >
              {house.sigil}
            </motion.div>

            <div>
              <motion.div
                 initial={{ width: 0 }}
                 whileInView={{ width: '100px' }}
                 transition={{ duration: 1 }}
                 style={{ backgroundColor: house.colors.accent }}
                 className="h-1 mb-6"
              />
              <h3 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tighter text-white uppercase shadow-black drop-shadow-xl">
                 <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
                   {house.name}
                 </span>
              </h3>
              <p
                className="font-serif text-xl md:text-2xl text-got-gold italic tracking-widest mt-2"
              >
                 "{house.words}"
              </p>
            </div>
          </div>

          {/* Footer: Details */}
          <div className="md:max-w-xl self-end text-right">
             <div className="mb-8 space-y-2">
                <p className="font-sans text-xs uppercase tracking-[0.3em] text-white/40">Region</p>
                <p className="font-serif text-3xl md:text-4xl text-white/90">{house.region}</p>
             </div>

             <p className="font-sans text-base md:text-lg leading-relaxed text-gray-400 border-l-2 border-got-gold/20 pl-6 text-left md:text-right md:border-l-0 md:border-r-2 md:pr-6">
               {house.description}
             </p>

             <motion.button
                whileHover={{ x: 10 }}
                className="group mt-12 inline-flex items-center gap-3 text-sm uppercase tracking-widest text-[#e0e0e0] opacity-60 hover:opacity-100 transition-opacity"
             >
               <span>View Lineage</span>
               <span className="group-hover:translate-x-1 transition-transform">→</span>
             </motion.button>
          </div>

        </div>

        {/* Decorative Corner Borders */}
        <div className="absolute top-4 left-4 w-4 h-4 border-l border-t border-got-gold/40" />
        <div className="absolute top-4 right-4 w-4 h-4 border-r border-t border-got-gold/40" />
        <div className="absolute bottom-4 left-4 w-4 h-4 border-l border-b border-got-gold/40" />
        <div className="absolute bottom-4 right-4 w-4 h-4 border-r border-b border-got-gold/40" />
      </motion.div>
    </div>
  );
};

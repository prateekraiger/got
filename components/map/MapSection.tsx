import React, { useRef, useState } from 'react';
import { motion, useTransform, useSpring, useMotionValue } from 'framer-motion';

export const MapSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse position logic
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { width, height, left, top } = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - left) / width);
    mouseY.set((e.clientY - top) / height);
  };

  // Map movement (inverted to create "window" effect or direct for "looking around")
  // Let's go with "looking around" - moving mouse right looks right (moves map left)
  const mapX = useSpring(useTransform(mouseX, [0, 1], ['0%', '-50%']), { stiffness: 100, damping: 30 });
  const mapY = useSpring(useTransform(mouseY, [0, 1], ['0%', '-50%']), { stiffness: 100, damping: 30 });

  return (
    <section className="relative w-full h-screen bg-[#050505] overflow-hidden flex flex-col items-center justify-center py-20">
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#080808] to-[#1a1a1a]"></div>

      <div className="relative z-10 z-20 mb-8 text-center pointer-events-none">
        <p className="text-got-gold font-sans text-xs tracking-[0.3em] uppercase mb-2">Cartography</p>
        <h2 className="text-4xl md:text-6xl font-serif text-white">The Known World</h2>
      </div>

      {/* Map Interactive Container */}
      <div
        ref={containerRef}
        className="relative w-[90vw] md:w-[80vw] h-[60vh] md:h-[70vh] border border-got-gold/30 rounded-sm overflow-hidden shadow-2xl bg-[#080808] cursor-move group"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* The Map Itself - Large Layout */}
        <motion.div
          style={{ x: mapX, y: mapY }}
          className="absolute top-0 left-0 w-[200%] h-[200%]"
        >
          <img
            src="/images/map/westeros.png"
            alt="Map of Westeros"
            className="w-full h-full object-cover sepia-[0.3] brightness-90 contrast-125 saturate-50"
          />

          {/* Grid/Overlay texture on the map */}
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay pointer-events-none"></div>
        </motion.div>

        {/* UI Overlays */}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] border-[20px] border-[#080808]/10" />

        {/* Compass / Decoration */}
        <div className="absolute bottom-8 right-8 w-24 h-24 border-2 border-got-gold/20 rounded-full flex items-center justify-center opacity-50">
          <span className="text-got-gold font-serif text-2xl">N</span>
        </div>

        {/* Instruction Tooltip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 0 : 1 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/40 backdrop-blur-[2px]"
        >
          <div className="text-white font-sans text-xs tracking-widest border border-white/20 px-4 py-2 rounded-full backdrop-blur-md">
            MOVER TO EXPLORE
          </div>
        </motion.div>

      </div>
    </section>
  );
};

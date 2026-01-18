import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Embers } from '../effects/Embers';
import { TextReveal } from '../ui/TextReveal';
/* import { useTheme } from '../../context/ThemeContext'; */

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  /* const { accentColor } = useTheme(); Remove unused */

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1.25]); // Ken Burns

  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-got-black">
      {/* Cinematic Background Layer */}
      <motion.div
        style={{ y, scale, opacity }}
        className="absolute inset-0 z-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] ease-linear"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1533158388470-9a56699990c6?q=80&w=2670&auto=format&fit=crop')`,
            filter: 'brightness(0.4) contrast(1.1) saturate(0)'
          }}
        />
        {/* Gradient Overlays for Depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-got-black/60 via-transparent to-got-black" />
        <div className="absolute inset-0 bg-hero-gradient opacity-90" />
        <div className="absolute inset-0 bg-vignette mix-blend-multiply" />
      </motion.div>

      {/* Atmospheric Fog Layers */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-30 mix-blend-screen overflow-hidden">
        <div className="absolute -bottom-[20%] -left-[10%] w-[120%] h-[50%] bg-gradient-to-t from-gray-500/20 to-transparent blur-[100px] animate-fog-flow" />
        <div className="absolute -bottom-[30%] -right-[10%] w-[120%] h-[60%] bg-gradient-to-t from-gray-400/10 to-transparent blur-[80px] animate-fog-flow" style={{ animationDirection: 'reverse', animationDuration: '25s' }} />
      </div>

      <Embers />

      {/* Hero Content */}
      <div className="relative z-20 flex h-full w-full flex-col items-center justify-center px-4 text-center">
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="flex flex-col items-center gap-6"
        >
          {/* Decorative Top Line */}
          <div className="flex items-center gap-4 opacity-60">
             <motion.div
               initial={{ width: 0 }}
               animate={{ width: 80 }}
               transition={{ delay: 1, duration: 1, ease: 'easeOut' }}
               className="h-[1px] bg-gradient-to-r from-transparent via-got-gold to-transparent"
             />
             <motion.span
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 1.5 }}
               className="font-serif text-[10px] tracking-[0.4em] text-got-gold uppercase"
             >
               The Saga Begins
             </motion.span>
             <motion.div
               initial={{ width: 0 }}
               animate={{ width: 80 }}
               transition={{ delay: 1, duration: 1, ease: 'easeOut' }}
               className="h-[1px] bg-gradient-to-r from-transparent via-got-gold to-transparent"
             />
          </div>

          <h1 className="relative font-serif text-6xl md:text-8xl lg:text-[10rem] leading-none tracking-tighter drop-shadow-2xl">
            <span className="absolute inset-0 text-metallic-gold blur-[2px] opacity-50 select-none" aria-hidden="true">
               WESTEROS
            </span>
            <span className="relative text-metallic-gold">
              <TextReveal delay={0.4} threshold={0}>
                WESTEROS
              </TextReveal>
            </span>
          </h1>

          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-metallic-silver tracking-[0.2em] -mt-2 md:-mt-4">
            <TextReveal delay={1.2} threshold={0}>
              CHRONICLES
            </TextReveal>
          </h2>

          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 2.2, duration: 1 }}
             className="mt-8 max-w-lg text-center"
          >
            <p className="font-sans text-sm text-gray-400 leading-relaxed opacity-80 mix-blend-plus-lighter">
              Immerse yourself in the history, the houses, and the legends of the Seven Kingdoms.
              Winter is coming.
            </p>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] text-got-gold/60">Explore</span>
          <div className="h-16 w-[1px] bg-gradient-to-b from-transparent via-got-gold to-transparent opacity-50">
             <motion.div
               animate={{ y: [0, 64, 0] }}
               transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
               className="h-1/2 w-full bg-got-gold blur-[1px]"
             />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

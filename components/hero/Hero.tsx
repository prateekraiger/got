import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Embers } from '../effects/Embers';
import { TextReveal } from '../ui/TextReveal';
import { useTheme } from '../../context/ThemeContext';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { accentColor } = useTheme();
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  
  // Indicator progress: fill up as you scroll down the hero
  const indicatorHeight = useTransform(scrollYProgress, [0, 0.8], ['0%', '100%']);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-got-black">
      {/* Background Image with Parallax & Scale */}
      <motion.div 
        style={{ y, scale, opacity }}
        className="absolute inset-0 z-0"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60 grayscale-[30%]"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1533158388470-9a56699990c6?q=80&w=2670&auto=format&fit=crop')`,
            filter: 'brightness(0.6) contrast(1.2)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-got-black/20 to-got-black" />
        <div className="absolute inset-0 bg-gradient-radial from-transparent to-got-black opacity-80" />
      </motion.div>

      {/* Atmospheric Effects */}
      <Embers />

      {/* Content */}
      <div className="relative z-20 flex h-full w-full flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          className="mb-6 flex flex-col items-center gap-4"
        >
          <motion.span 
            animate={{ backgroundColor: accentColor }}
            className="h-[1px] w-20 opacity-50"
          ></motion.span>
          <motion.p 
             animate={{ color: accentColor }}
             className="font-sans text-xs uppercase tracking-[0.3em] opacity-80"
          >
            The World of Ice and Fire
          </motion.p>
          <motion.span 
             animate={{ backgroundColor: accentColor }}
             className="h-[1px] w-20 opacity-50"
          ></motion.span>
        </motion.div>

        <h1 className="font-serif text-5xl md:text-8xl lg:text-9xl tracking-tighter text-white drop-shadow-2xl">
          <TextReveal delay={0.2} threshold={0.1}>
            WESTEROS
          </TextReveal>
        </h1>
        
        <h2 className="mt-4 font-serif text-2xl md:text-4xl text-got-silver opacity-80">
          <TextReveal delay={0.8} threshold={0.1}>
            CHRONICLES
          </TextReveal>
        </h2>

        {/* Dynamic Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <p className="text-[10px] uppercase tracking-widest text-white/40">Explore the Realm</p>
          
          <div className="relative h-24 w-[2px] overflow-hidden rounded-full bg-white/10">
            {/* Background track */}
            <div className="absolute inset-0 opacity-20 bg-white"></div>
            
            {/* Filling bar - growing upwards */}
            <motion.div 
              style={{ 
                height: indicatorHeight,
                backgroundColor: accentColor
              }}
              className="absolute bottom-0 left-0 w-full"
            />
          </div>
          
          {/* Decorative Sigil Marker at bottom */}
          <div className="text-[10px] opacity-50">
            ▼
          </div>
        </motion.div>
      </div>
    </section>
  );
};
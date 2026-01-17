import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView, MotionValue, Variants, useReducedMotion } from 'framer-motion';
import { House } from '../../types';
import { TextReveal } from '../ui/TextReveal';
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
  const shouldReduceMotion = useReducedMotion();

  const scale = useTransform(progress, range, [1, targetScale]);
  const yContent = useTransform(progress, range, [0, 50]);

  // Update global theme when this card is in focus
  useEffect(() => {
    if (isInView) {
      setAccentColor(house.colors.accent);
    }
  }, [isInView, house.colors.accent, setAccentColor]);

  // Sigil Micro-animation variants
  const sigilVariants: Variants = {
    animate: {
      scale: shouldReduceMotion ? 1 : [1, 1.05, 1],
      opacity: shouldReduceMotion ? 1 : [0.8, 1, 0.8],
      filter: shouldReduceMotion ? 'brightness(1)' : ['brightness(1)', 'brightness(1.2)', 'brightness(1)'],
      y: shouldReduceMotion ? 0 : [0, -10, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    initial: {
      scale: 1,
      opacity: 0.8,
      y: 0
    }
  };

  return (
    <div ref={containerRef} className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
      <motion.div 
        style={{ scale, top: `calc(-5vh + ${index * 25}px)` }} 
        className="relative flex h-[90vh] w-[95vw] md:w-[80vw] max-w-7xl origin-top flex-col overflow-hidden rounded-md border border-white/10 bg-got-charcoal shadow-2xl transition-colors duration-1000"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={house.image} 
            alt={house.name} 
            className="h-full w-full object-cover opacity-40 transition-transform duration-[2s] hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 grid h-full grid-cols-1 md:grid-cols-2">
          
          {/* Left: Sigil & Title */}
          <div className="flex flex-col justify-end p-8 md:p-16">
            <motion.div style={{ y: yContent }} className="space-y-6">
              
              {/* Sigil with Micro-Animation */}
              <motion.div 
                variants={sigilVariants}
                initial="initial"
                animate="animate"
                className="text-8xl md:text-9xl grayscale filter mix-blend-overlay origin-left will-change-transform"
              >
                <span role="img" aria-label={`Sigil of ${house.name}`}>{house.sigil}</span>
              </motion.div>
              
              <div>
                <h3 className="font-serif text-3xl md:text-5xl text-white">
                  <TextReveal>{house.name}</TextReveal>
                </h3>
                <motion.p 
                  initial={{ color: '#fff' }}
                  animate={{ color: house.colors.primary }}
                  transition={{ duration: 1 }}
                  className="font-serif text-lg md:text-xl italic tracking-wider mt-2"
                >
                   "{house.words}"
                </motion.p>
              </div>

              <motion.div 
                animate={{ backgroundColor: house.colors.accent }}
                className="h-[1px] w-24 opacity-50 transition-colors duration-1000"
              />

              <div className="space-y-2">
                 <p className="font-sans text-xs uppercase tracking-widest text-white/40">Region</p>
                 <p className="font-serif text-lg text-white/80">{house.region}</p>
              </div>
            </motion.div>
          </div>

          {/* Right: Description */}
          <div className="flex flex-col justify-end p-8 md:p-16 pb-24 md:pb-32">
             <motion.p 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               transition={{ duration: 1, delay: 0.3 }}
               className="font-sans text-lg md:text-xl leading-relaxed text-slate-300/80 md:w-3/4 ml-auto text-right md:text-left"
             >
               {house.description}
             </motion.p>
             
             <motion.button
                whileHover={{ scale: 1.05, x: 10 }}
                whileTap={{ scale: 0.95 }}
                className="group mt-8 ml-auto flex items-center gap-4 text-sm uppercase tracking-widest text-white md:ml-0"
             >
               <span className="relative pb-1">
                 View History
                 <motion.span 
                   animate={{ backgroundColor: house.colors.accent }}
                   className="absolute bottom-0 left-0 h-[1px] w-0 transition-all duration-300 group-hover:w-full" 
                 />
               </span>
               <motion.span animate={{ color: house.colors.accent }}>→</motion.span>
             </motion.button>
          </div>

        </div>
      </motion.div>
    </div>
  );
};
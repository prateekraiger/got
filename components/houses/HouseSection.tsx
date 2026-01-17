import React, { useRef } from 'react';
import { useScroll, motion } from 'framer-motion';
import { HOUSES } from '../../constants';
import { HouseCard } from './HouseCard';
import { TextReveal } from '../ui/TextReveal';
import { useTheme } from '../../context/ThemeContext';

export const HouseSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { accentColor } = useTheme();
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section className="relative w-full bg-got-black py-20">
      
      {/* Section Header */}
      <div className="mb-20 px-6 text-center md:mb-32">
        <motion.p 
          animate={{ color: accentColor }}
          className="mb-4 font-sans text-xs uppercase tracking-[0.2em] opacity-70 transition-colors duration-700"
        >
          The Great Houses
        </motion.p>
        <h2 className="font-serif text-4xl text-white md:text-6xl lg:text-7xl">
          <TextReveal>Rulers of the Realm</TextReveal>
        </h2>
      </div>

      {/* Stacked Cards Container */}
      <div ref={containerRef} className="relative">
        {HOUSES.map((house, index) => {
          const targetScale = 1 - (HOUSES.length - index) * 0.05;
          
          return (
            <HouseCard
              key={house.id}
              index={index}
              house={house}
              progress={scrollYProgress}
              range={[index * 0.1, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
      
      {/* Spacer for smooth exit */}
      <div className="h-[20vh]" />
    </section>
  );
};

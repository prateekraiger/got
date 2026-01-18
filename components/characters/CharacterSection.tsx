import React from 'react';
import { motion } from 'framer-motion';
import { CHARACTERS } from '../../constants';
import { TextReveal } from '../ui/TextReveal';

export const CharacterSection: React.FC = () => {
  return (
    <section className="relative min-h-screen py-32 px-6 overflow-hidden bg-[#0a0a0a]">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 pointer-events-none mix-blend-overlay"></div>
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-[#080808] to-transparent z-10"></div>
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#080808] to-transparent z-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-20 mb-20 text-center"
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: '100px' }}
          transition={{ duration: 0.8 }}
          className="h-[1px] bg-got-gold mx-auto mb-6"
        />
        <h2 className="text-5xl md:text-8xl font-serif font-bold text-white mb-2 tracking-tighter">
          <TextReveal className="text-metallic-silver">KEY</TextReveal> <TextReveal className="text-metallic-gold" delay={0.2}>FIGURES</TextReveal>
        </h2>
        <p className="mt-4 text-gray-400 font-sans text-xs md:text-sm tracking-[0.4em] uppercase">
          Players of the Great Game
        </p>
      </motion.div>

      <div className="relative z-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[90rem] mx-auto">
        {CHARACTERS.map((char, index) => (
          <motion.div
            key={char.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative aspect-[3/5] rounded-sm overflow-hidden bg-gray-900 border border-white/5 hover:border-got-gold/40 transition-colors duration-500"
          >
            {/* Image Background */}
            <div className="absolute inset-0 w-full h-full">
               <img
                 src={char.image}
                 alt={char.name}
                 className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110 grayscale group-hover:grayscale-0"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500"></div>
               <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>

            {/* Hover Content Reveal */}
            <div className="absolute inset-0 flex flex-col justify-end p-6 z-10">
              <div className="transform transition-transform duration-500 group-hover:-translate-y-4">
                <div className="overflow-hidden">
                  <h3 className="text-2xl md:text-3xl font-serif text-white leading-none mb-1 transform translate-y-0 group-hover:-translate-y-2 transition-transform duration-500">
                    {char.name.split(' ')[0]}
                    <span className="block text-got-gold">{char.name.split(' ').slice(1).join(' ')}</span>
                  </h3>
                </div>

                <div className="h-[1px] w-12 bg-got-gold mb-3 opacity-60 group-hover:w-full transition-all duration-700"></div>

                <p className="text-xs text-gray-300 uppercase tracking-widest mb-4 opacity-80">
                  {char.title}
                </p>

                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
                  <div className="overflow-hidden">
                    <p className="text-sm text-gray-400 italic font-serif leading-relaxed mb-4 border-l border-got-gold/50 pl-3">
                      "{char.quote}"
                    </p>
                    <div className="flex flex-wrap gap-2">
                       {char.tags.map(tag => (
                         <span key={tag} className="text-[10px] uppercase tracking-wider text-gray-500 bg-white/5 px-2 py-1 rounded-sm">
                           {tag}
                         </span>
                       ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Corner Decor */}
            <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="text-got-gold text-lg">✦</span>
            </div>

          </motion.div>
        ))}
      </div>
    </section>
  );
};

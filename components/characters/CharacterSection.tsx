import React from 'react';
import { motion } from 'framer-motion';
import { CHARACTERS } from '../../constants';
import { useTheme } from '../../context/ThemeContext';

export const CharacterSection: React.FC = () => {
  const { accentColor } = useTheme();

  return (
    <section className="relative min-h-screen py-24 px-8 overflow-hidden bg-black">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black to-transparent z-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-20 mb-16 text-center"
      >
        <h2 className="text-5xl md:text-7xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 mb-4">
          Key Figures
        </h2>
        <div className="w-24 h-1 mx-auto bg-gradient-to-r from-transparent via-got-gold to-transparent"></div>
        <p className="mt-4 text-got-silver font-sans text-lg tracking-widest uppercase">
          Players of the Great Game
        </p>
      </motion.div>

      <div className="relative z-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {CHARACTERS.map((char, index) => (
          <motion.div
            key={char.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative h-[400px] rounded-xl overflow-hidden cursor-pointer"
          >
            {/* Image Background */}
            <div className="absolute inset-0 w-full h-full">
               <img
                 src={char.image}
                 alt={char.name}
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
            </div>

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-6">
              <motion.div
                className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
              >
                <div className="border-l-2 border-got-gold pl-4 mb-2">
                  <h3 className="text-2xl font-serif text-white font-bold">{char.name}</h3>
                  <p className="text-sm text-got-gold uppercase tracking-widest">{char.title}</p>
                </div>

                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <p className="text-sm text-gray-300 italic mb-4 font-serif">"{char.quote}"</p>
                  <div className="flex flex-wrap gap-2">
                    {char.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 border border-white/20 rounded-full text-white/70">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Hover Border Glow */}
            <div
              className="absolute inset-0 border border-white/10 group-hover:border-got-gold/50 transition-colors duration-500 rounded-xl"
              style={{ boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)' }}
            ></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { themes } from '../data/mockData';

const ThemesSection = () => {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="themes" ref={ref} className="relative py-20 md:py-32 bg-[#0d0d20] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#007BFF]/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16"
        >
          <div>
            <span className="text-sm font-semibold text-[#7B1FA2] uppercase tracking-widest">Univers immersifs</span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Choisissez votre{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7B1FA2] to-[#40E0D0]">
                alter ego
              </span>
            </h2>
          </div>
          <p className="text-white/50 text-sm sm:text-base max-w-md">
            Des themes generes par IA, personnalisables en temps reel pour chaque evenement.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-8">
          {themes.map((theme, i) => (
            <motion.button
              key={theme.id}
              type="button"
              onClick={() => setActive(i)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 sm:px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                active === i
                  ? 'text-white bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] shadow-lg shadow-[#007BFF]/30'
                  : 'text-white/60 bg-white/5 border border-white/10 hover:border-white/20'
              }`}
            >
              {theme.name}
            </motion.button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <img
                  src={themes[active].image}
                  alt={themes[active].name}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 mix-blend-overlay opacity-40"
                  style={{ backgroundColor: themes[active].color }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d20] via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-8 -right-8 w-32 h-32 rounded-full border border-dashed border-white/10"
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <div
                className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider"
                style={{ backgroundColor: `${themes[active].accent}20`, color: themes[active].accent }}
              >
                Theme IA
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">{themes[active].name}</h3>
              <p className="text-white/60 text-base sm:text-lg leading-relaxed">{themes[active].tagline}</p>

              <div className="grid grid-cols-2 gap-4">
                {['Effets temps reel', 'Costumes IA', 'Fond dynamique', 'Filtres premium'].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-2 text-sm text-white/70"
                  >
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: themes[active].accent }}
                    />
                    {item}
                  </motion.div>
                ))}
              </div>

              <motion.a
                href="#demo"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold transition-all"
                style={{ background: `linear-gradient(135deg, ${themes[active].color}, ${themes[active].accent})` }}
              >
                Essayer ce theme
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ThemesSection;

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const HeroSection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = ['Transformez', 'chaque', 'instant', 'en', 'legende'];

  return (
    <section id="accueil" ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <div className="absolute inset-0 bg-[#0a0a1a]" />
        <img
          src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1920&q=80"
          alt="Evenement avec photobooth"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a]/60 via-[#0a0a1a]/80 to-[#0a0a1a]" />
      </motion.div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-[#007BFF]/20 to-transparent blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-1/2 -left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#7B1FA2]/20 to-transparent blur-3xl"
        />
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
            className="absolute w-2 h-2 rounded-full bg-[#40E0D0]"
            style={{
              top: `${20 + i * 12}%`,
              left: `${10 + i * 15}%`,
            }}
          />
        ))}
      </div>

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#92FE9D] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#92FE9D]" />
              </span>
              <span className="text-xs sm:text-sm text-white/70">IA generative · Photobooth nouvelle generation</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className={`inline-block mr-2 sm:mr-3 ${
                    i >= 3 ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D]' : ''
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-base sm:text-lg text-white/60 max-w-lg mb-8 leading-relaxed"
            >
              Le photobooth intelligent qui fusionne reconnaissance faciale et prompts IA pour vous transformer en super-heros, pirate ou bien plus encore.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                href="#themes"
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0,123,255,0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 text-center font-semibold text-white rounded-2xl bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] transition-all"
              >
                Explorer les themes
              </motion.a>
              <motion.a
                href="#processus"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 text-center font-semibold text-white/80 rounded-2xl border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all"
              >
                Voir la demo
              </motion.a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative hidden sm:block"
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto">
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-[#007BFF]/20"
              >
                <img
                  src="https://images.unsplash.com/photo-1534809027769-d63ddf98de72?w=600&q=80"
                  alt="Transformation super-heros IA"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1a] via-transparent to-transparent" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-4 -left-4 md:-left-8 w-32 md:w-40 aspect-square rounded-2xl overflow-hidden border-2 border-[#40E0D0]/50 shadow-lg"
              >
                <img
                  src="https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=300&q=80"
                  alt="Theme pirate"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-2 -right-2 md:-right-6 px-4 py-2 rounded-xl bg-[#12122a]/90 backdrop-blur-xl border border-white/10"
              >
                <span className="text-xs text-[#92FE9D] font-mono">IA · 1.2s</span>
              </motion.div>

              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-1/2 -right-6 md:-right-10 px-3 py-2 rounded-lg bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white text-xs font-semibold shadow-lg"
              >
                300 DPI
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        >
          <span className="text-xs text-white/40 uppercase tracking-widest">Defiler</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border-2 border-white/20 flex justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-white/40" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

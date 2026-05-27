import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-blood/5 via-black to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />

        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blood/5"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-blood/3"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="mb-6"
        >
          <span className="font-body text-xs tracking-[0.5em] text-blood/70 uppercase">
            ── Музыкальный исполнитель ──
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.5 }}
          className="font-decay text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white/90 text-shadow-glow leading-[0.9] mb-8"
        >
          Ростислав Чащин
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.9 }}
          className="font-gothic italic text-lg sm:text-xl md:text-2xl text-white/30 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Там, где эхо тонет в дожде, а маски растворяются
          <br />
          <span className="text-blood/40">в чернилах забытых ночей</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139,0,0,0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-blood/20 border border-blood/50 text-white font-body text-sm tracking-[0.3em] uppercase hover:bg-blood/30 transition-all duration-700"
          >
            Enter the Carnival
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 border border-white/10 text-white/40 font-body text-sm tracking-[0.3em] uppercase hover:text-white/60 hover:border-white/20 transition-all duration-700"
          >
            Listen Now
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-20"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-12 mx-auto bg-gradient-to-b from-transparent via-white/20 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}

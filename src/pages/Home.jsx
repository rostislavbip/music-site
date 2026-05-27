import Hero from '../components/Hero'
import Tracks from '../components/Tracks'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <>
      <Hero />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="relative py-8 px-6 lg:px-12"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-blood/30 to-transparent mx-auto mb-8" />
          <p className="font-gothic text-lg md:text-xl text-white/20 italic leading-relaxed">
            "In the wet glow of dying lanterns, the carousel still turns —
            <span className="text-blood/30"> its music softer than the rain that swallows it."</span>
          </p>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-blood/30 to-transparent mx-auto mt-8" />
        </div>
      </motion.div>

      <Tracks />

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative py-24 px-6 lg:px-12"
      >
        <div className="max-w-3xl mx-auto text-center">
          <span className="font-body text-xs tracking-[0.5em] text-blood/40 uppercase">
            ── The Show Continues ──
          </span>
          <h2 className="font-gothic text-3xl md:text-5xl text-white/60 mt-6 mb-6">
            Stay in the Shadows
          </h2>
          <p className="font-body text-sm text-white/20 mb-10 max-w-md mx-auto leading-relaxed">
            Receive whispers of new releases and secret performances.
            No light. Only signals in the dark.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-5 py-3 bg-white/3 border border-white/5 text-white/40 font-body text-sm placeholder:text-white/15 focus:outline-none focus:border-blood/30 transition-colors duration-500"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 bg-blood/20 border border-blood/40 text-white/70 font-body text-xs tracking-[0.2em] uppercase hover:bg-blood/30 transition-all duration-500"
            >
              Subscribe
            </motion.button>
          </div>
        </div>
      </motion.section>
    </>
  )
}

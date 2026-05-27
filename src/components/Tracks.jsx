import { motion } from 'framer-motion'
import TrackCard from './TrackCard'

const tracks = [
  {
    id: 1,
    title: 'Drowned Masquerade',
    artist: 'Ростислав Чащин',
    tag: 'Noir',
    duration: '4:32',
    number: 'I',
    progress: 73,
  },
  {
    id: 2,
    title: 'Ink & Ashes',
    artist: 'Ростислав Чащин',
    tag: 'Darkwave',
    duration: '5:17',
    number: 'II',
    progress: 45,
  },
  {
    id: 3,
    title: 'The Veil Tears',
    artist: 'Ростислав Чащин',
    tag: 'Gothic',
    duration: '3:58',
    number: 'III',
    progress: 88,
  },
  {
    id: 4,
    title: 'Rain Processional',
    artist: 'Ростислав Чащин',
    tag: 'Ambient',
    duration: '6:41',
    number: 'IV',
    progress: 32,
  },
  {
    id: 5,
    title: 'Candle & Bone',
    artist: 'Ростислав Чащин',
    tag: 'Ritual',
    duration: '4:09',
    number: 'V',
    progress: 61,
  },
  {
    id: 6,
    title: 'Wet Lantern Waltz',
    artist: 'Ростислав Чащин',
    tag: 'Waltz',
    duration: '3:24',
    number: 'VI',
    progress: 95,
  },
]

export default function Tracks() {
  return (
    <section className="relative py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="font-body text-xs tracking-[0.5em] text-blood/50 uppercase">
            ── Echoes from the stage ──
          </span>
          <h2 className="font-gothic text-4xl md:text-5xl lg:text-6xl text-white/80 mt-4">
            Recent Works
          </h2>
          <div className="w-16 h-px bg-blood/30 mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {tracks.map((track, index) => (
            <TrackCard key={track.id} track={track} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border border-white/5 text-white/30 font-body text-xs tracking-[0.3em] uppercase hover:border-blood/20 hover:text-blood/60 transition-all duration-700"
          >
            View All Tracks
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'

const links = {
  Navigation: ['Home', 'Tracks', 'About', 'Contact'],
  Social: ['Bandcamp', 'SoundCloud', 'Spotify', 'YouTube'],
  Legal: ['Privacy', 'Terms', 'Licenses'],
}

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-6 h-6 border border-blood/40 rotate-45 flex items-center justify-center">
                <span className="text-blood text-[10px] font-decay -rotate-45">Р</span>
              </div>
              <span className="font-decay text-sm tracking-[0.3em] text-white/50">Р. ЧАЩИН</span>
            </motion.div>
            <p className="font-gothic italic text-sm text-white/20 leading-relaxed">
              Music born from rain-soaked streets
              <br />
              and the whispers of old carnivals.
            </p>
          </div>

          {Object.entries(links).map(([title, items], i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h4 className="font-body text-[10px] tracking-[0.3em] text-blood/40 uppercase mb-4">
                {title}
              </h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="font-body text-sm text-white/20 hover:text-white/50 transition-colors duration-500"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/10">
            &copy; {new Date().getFullYear()} Ростислав Чащин. All rights dissolved in rain.
          </p>
          <motion.div
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="flex items-center gap-2"
          >
            <div className="w-1 h-1 rounded-full bg-blood/30" />
            <div className="w-1 h-1 rounded-full bg-blood/20" />
            <div className="w-1 h-1 rounded-full bg-blood/10" />
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function TrackCard({ track, index }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <div className="card-dark rounded-sm overflow-hidden transition-all duration-700 group-hover:border-blood/20">
        <div className="relative aspect-square overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-wet-stone to-ink" />
          
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ opacity: isHovered ? 0.08 : 0.03 }}
            transition={{ duration: 0.5 }}
          >
            <svg viewBox="0 0 100 100" className="w-3/4 h-3/4 text-blood">
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.3" />
              <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" strokeWidth="0.2" />
              <line x1="5" y1="50" x2="95" y2="50" stroke="currentColor" strokeWidth="0.2" />
              <line x1="50" y1="5" x2="50" y2="95" stroke="currentColor" strokeWidth="0.2" />
            </svg>
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

          <motion.div
            className="absolute inset-0 bg-blood/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          />

          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="font-body text-[10px] tracking-[0.3em] text-blood/60 uppercase mb-1">
                  {track.tag}
                </p>
                <h3 className="font-gothic text-lg text-white/90 leading-tight">
                  {track.title}
                </h3>
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 flex items-center justify-center border border-white/10 hover:border-blood/50 transition-colors duration-500"
              >
                <svg className="w-4 h-4 text-white/60 group-hover:text-blood" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </motion.button>
            </div>
          </div>

          <motion.div
            className="absolute top-4 right-4"
            animate={{ rotate: isHovered ? 180 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-6 h-6 border border-white/5 rounded-full flex items-center justify-center">
              <span className="text-[8px] text-white/20 font-body">{track.number}</span>
            </div>
          </motion.div>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="font-gothic italic text-sm text-white/30">{track.artist}</span>
            <span className="font-body text-xs text-white/20">{track.duration}</span>
          </div>

          <div className="w-full h-px bg-white/5 mb-3" />

          <div className="flex items-center gap-2">
            <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blood/60 to-blood/20 rounded-full"
                initial={{ width: '0%' }}
                whileInView={{ width: `${track.progress}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5 + index * 0.1 }}
              />
            </div>
            <span className="text-[10px] text-white/15 font-body">{track.progress}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const drops = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 2,
  duration: 0.6 + Math.random() * 0.4,
  opacity: 0.1 + Math.random() * 0.2,
  height: 12 + Math.random() * 24,
}))

export default function RainEffect() {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {drops.map((drop) => (
        <motion.div
          key={drop.id}
          className="absolute top-0 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent"
          style={{
            left: drop.left,
            height: drop.height,
          }}
          animate={{
            y: ['0vh', '100vh'],
          }}
          transition={{
            duration: drop.duration,
            repeat: Infinity,
            ease: 'linear',
            delay: drop.delay,
          }}
        />
      ))}
      <div className="absolute inset-0 vignette pointer-events-none" />
    </div>
  )
}

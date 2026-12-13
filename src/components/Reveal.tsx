import { motion, type MotionStyle } from 'framer-motion'
import type { ReactNode } from 'react'

/** Fades/slides in when scrolled into view and reverses when scrolled back out, so it replays every time. */
export default function Reveal({ children, delay = 0, y = 36, style, className }: { children: ReactNode; delay?: number; y?: number; style?: MotionStyle; className?: string }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: '-60px' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

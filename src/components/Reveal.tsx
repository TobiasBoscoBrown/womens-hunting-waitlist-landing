import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type RevealProps = {
  children: ReactNode
  /** stagger delay in seconds */
  delay?: number
  /** vertical travel distance in px */
  y?: number
  className?: string
}

/**
 * Subtle, tasteful scroll-reveal. Fades + slides content into view
 * once, when ~20% enters the viewport. Fully disabled (instant show)
 * when the user prefers reduced motion.
 */
export default function Reveal({ children, delay = 0, y = 24, className }: RevealProps) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

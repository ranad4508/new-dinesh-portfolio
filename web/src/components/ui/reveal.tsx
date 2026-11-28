import { motion } from 'motion/react'
import type { ReactNode } from 'react'

import { ease } from '@/lib/utils'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Seconds to wait after entering the viewport. */
  delay?: number
  /** Starting vertical offset in px. */
  y?: number
}

/** Fades and rises its children into place the first time they scroll into view. */
export function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.75, delay, ease: ease.out }}
    >
      {children}
    </motion.div>
  )
}

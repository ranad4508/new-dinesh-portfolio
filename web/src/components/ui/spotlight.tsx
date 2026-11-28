import { motion } from 'motion/react'

import { cn } from '@/lib/utils'

interface SpotlightProps {
  className?: string
}

/**
 * Aceternity-style spotlight: a soft beam of light that sweeps into place on mount.
 * Only transform + opacity are animated, so it stays on the GPU.
 */
export function Spotlight({ className }: SpotlightProps) {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, x: -140, y: -80 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 2, ease: 'easeOut' }}
      className={cn(
        'pointer-events-none absolute -top-1/3 -left-1/4 h-[130%] w-[70%] -rotate-[32deg] blur-3xl',
        className,
      )}
      style={{
        background:
          'linear-gradient(to right, transparent, color-mix(in oklab, var(--primary) 32%, transparent) 50%, transparent)',
      }}
    />
  )
}

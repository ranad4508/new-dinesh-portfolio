import { motion, useMotionTemplate, useMotionValue } from 'motion/react'
import { useEffect } from 'react'

import { cn } from '@/lib/utils'

interface PointerGlowProps {
  className?: string
  /** Glow radius in px. */
  size?: number
}

/**
 * A radial glow that trails the cursor inside the nearest positioned ancestor.
 * Pointer-events are off, so it never blocks interaction. Fine pointers only.
 */
export function PointerGlow({ className, size = 480 }: PointerGlowProps) {
  const x = useMotionValue(-1000)
  const y = useMotionValue(-1000)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const onMove = (e: globalThis.PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [x, y])

  const background = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, color-mix(in oklab, var(--primary) 14%, transparent), transparent 70%)`

  return (
    <motion.div
      aria-hidden
      className={cn('pointer-events-none fixed inset-0 z-0', className)}
      style={{ background }}
    />
  )
}

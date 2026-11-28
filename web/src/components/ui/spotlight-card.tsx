import { motion, useMotionTemplate, useMotionValue } from 'motion/react'
import type { PointerEvent, ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
}

/**
 * Aceternity-style card whose surface and border light up under the cursor.
 * Children render above the glow layers.
 */
export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const x = useMotionValue(-300)
  const y = useMotionValue(-300)

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - rect.left)
    y.set(e.clientY - rect.top)
  }

  const surface = useMotionTemplate`radial-gradient(320px circle at ${x}px ${y}px, color-mix(in oklab, var(--primary) 16%, transparent), transparent 75%)`
  const border = useMotionTemplate`radial-gradient(220px circle at ${x}px ${y}px, var(--primary), transparent 75%)`

  return (
    <div
      onPointerMove={onMove}
      className={cn(
        'group relative overflow-hidden rounded-3xl border border-border bg-surface/60 backdrop-blur-sm transition-colors',
        className,
      )}
    >
      {/* Border glow: a gradient masked down to a 1px ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] p-px opacity-0 transition-opacity duration-300 group-hover:opacity-100 [mask-composite:exclude] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)]"
        style={{ background: border }}
      />
      {/* Surface glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: surface }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}

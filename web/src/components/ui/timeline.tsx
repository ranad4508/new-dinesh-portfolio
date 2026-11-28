import { motion, useInView, useScroll, useSpring } from 'motion/react'
import { useRef, type ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface TimelineProps {
  children: ReactNode
  className?: string
}

/**
 * Vertical timeline whose gradient "beam" fills as you scroll (Aceternity-style).
 * Render <TimelineItem> children inside.
 */
export function Timeline({ children, className }: TimelineProps) {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 55%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 })

  return (
    <ol ref={ref} className={cn('relative', className)}>
      {/* Track */}
      <span aria-hidden className="absolute top-3 bottom-3 left-[11px] w-0.5 rounded-full bg-border" />
      {/* Scroll-driven fill */}
      <motion.span
        aria-hidden
        style={{ scaleY }}
        className="absolute top-3 bottom-3 left-[11px] w-0.5 origin-top rounded-full bg-gradient-to-b from-primary via-primary to-accent"
      />
      {children}
    </ol>
  )
}

interface TimelineItemProps {
  children: ReactNode
  className?: string
}

/** One entry: a marker that lights up once it reaches the middle of the screen, plus its content. */
export function TimelineItem({ children, className }: TimelineItemProps) {
  const ref = useRef<HTMLLIElement>(null)
  const reached = useInView(ref, { once: true, margin: '0px 0px -45% 0px' })

  return (
    <li ref={ref} className={cn('relative pb-10 pl-9 last:pb-0 sm:pl-14', className)}>
      <span
        aria-hidden
        className={cn(
          'absolute top-7 left-0 flex size-6 items-center justify-center rounded-full border-2 bg-background transition-all duration-500',
          reached ? 'scale-100 border-primary shadow-[0_0_18px_var(--primary)]' : 'scale-75 border-border',
        )}
      >
        <span
          className={cn(
            'size-2 rounded-full transition-colors duration-500',
            reached ? 'bg-accent' : 'bg-transparent',
          )}
        />
      </span>
      {children}
    </li>
  )
}

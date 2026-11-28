import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface MarqueeProps {
  children: ReactNode
  className?: string
  /** Pause the scroll while hovering. */
  pauseOnHover?: boolean
}

/**
 * Seamless infinite horizontal scroller. Content is rendered twice and the track
 * translates by -50%, so the loop has no visible seam. Edges fade out via a mask.
 */
export function Marquee({ children, className, pauseOnHover = true }: MarqueeProps) {
  return (
    <div
      className={cn(
        'group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]',
        className,
      )}
    >
      <div
        className={cn(
          'flex w-max shrink-0 animate-marquee items-center gap-3 pr-3',
          pauseOnHover && 'group-hover:[animation-play-state:paused]',
        )}
      >
        {children}
        {/* Duplicate for the seamless loop — hidden from assistive tech. */}
        <div aria-hidden className="flex items-center gap-3">
          {children}
        </div>
      </div>
    </div>
  )
}

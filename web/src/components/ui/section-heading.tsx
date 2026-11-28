import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

import { Reveal } from './reveal'

interface SectionHeadingProps {
  /** Small mono label above the title, e.g. "01 — About". */
  eyebrow: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
  className?: string
}

/** Consistent heading block used at the top of every section. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'flex max-w-3xl flex-col gap-4',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <span className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-accent uppercase">
        <span aria-hidden className="h-px w-8 bg-accent/60" />
        {eyebrow}
      </span>
      <h2 className="text-4xl font-bold text-balance sm:text-5xl">{title}</h2>
      {description && (
        <p className="text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">{description}</p>
      )}
    </Reveal>
  )
}

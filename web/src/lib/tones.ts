import type { Tone } from '@/types'

/**
 * Class bundles for the three accent tones. Written out in full (not interpolated)
 * so Tailwind can see every class at build time.
 */
export const toneStyles: Record<Tone, { text: string; bg: string; ring: string; hoverBorder: string }> = {
  primary: {
    text: 'text-primary',
    bg: 'bg-primary/12',
    ring: 'ring-primary/25',
    hoverBorder: 'hover:border-primary/50',
  },
  tertiary: {
    text: 'text-tertiary',
    bg: 'bg-tertiary/12',
    ring: 'ring-tertiary/25',
    hoverBorder: 'hover:border-tertiary/50',
  },
  accent: {
    text: 'text-accent',
    bg: 'bg-accent/12',
    ring: 'ring-accent/25',
    hoverBorder: 'hover:border-accent/50',
  },
}

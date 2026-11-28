import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Merge conditional class names and resolve Tailwind conflicts. */
export const cn = (...inputs: ClassValue[]): string => twMerge(clsx(inputs))

/** Easing curves shared across the app so motion feels consistent. */
export const ease = {
  /** Smooth, confident deceleration — default for entrances. */
  out: [0.22, 1, 0.36, 1],
  /** Symmetric — used for full-screen transitions like the preloader curtain. */
  inOut: [0.76, 0, 0.24, 1],
} as const

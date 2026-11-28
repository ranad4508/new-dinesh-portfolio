import { animate, motion, useMotionValue, useMotionValueEvent, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { siteDefaults } from '@/config/site'
import { useLockScroll } from '@/hooks/use-lock-scroll'
import { ease } from '@/lib/utils'

const STEPS = [
  { at: 0, text: 'Booting runtime…' },
  { at: 28, text: 'Provisioning cloud resources…' },
  { at: 56, text: 'Loading AI models…' },
  { at: 82, text: 'Compiling interface…' },
  { at: 98, text: 'Ready.' },
] as const

const YEAR = new Date().getFullYear()

interface PreloaderProps {
  /** Called once the progress bar completes — the parent then unmounts us so the exit curtain plays. */
  onComplete: () => void
}

/**
 * Full-screen intro. A 0→100 counter drives the progress bar and a terminal-style status line.
 * Exiting (via AnimatePresence in the parent) slides the whole panel up like a curtain.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  useLockScroll(true)

  const progress = useMotionValue(0)
  const count = useTransform(progress, (v) => Math.round(v))
  const barScale = useTransform(progress, [0, 100], [0, 1])
  const [status, setStatus] = useState<string>(STEPS[0].text)

  // Keep the latest callback without restarting the animation if the parent re-renders.
  const onCompleteRef = useRef(onComplete)
  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useMotionValueEvent(count, 'change', (value) => {
    const step = [...STEPS].reverse().find((s) => value >= s.at)
    if (step) setStatus(step.text)
  })

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined
    const controls = animate(progress, 100, {
      duration: 2.6,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => {
        timeout = setTimeout(() => onCompleteRef.current(), 350)
      },
    })
    return () => {
      controls.stop()
      clearTimeout(timeout)
    }
  }, [progress])

  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[oklch(0.12_0.03_285)] p-6 text-white sm:p-10"
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.95, ease: ease.inOut } }}
    >
      {/* Ambient glow — violet from one corner, amber (complement) from the other */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 size-[34rem] rounded-full bg-[oklch(0.56_0.23_285)] opacity-30 blur-[120px]" />
        <div className="absolute -right-40 -bottom-40 size-[30rem] rounded-full bg-[oklch(0.82_0.15_78)] opacity-20 blur-[120px]" />
      </div>

      {/* Top row */}
      <motion.div
        className="relative flex items-center justify-between font-mono text-xs tracking-widest text-white/50 uppercase"
        exit={{ opacity: 0, transition: { duration: 0.3 } }}
      >
        <span>{siteDefaults.name}</span>
        <span className="hidden sm:inline">Portfolio · {YEAR}</span>
      </motion.div>

      {/* Monogram */}
      <motion.div
        className="relative flex flex-col items-center gap-6"
        exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.4 } }}
      >
        <div className="relative">
          <motion.div
            aria-hidden
            className="absolute -inset-6 rounded-full border border-white/10"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, ease: 'linear', repeat: Infinity }}
          >
            <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-[oklch(0.82_0.15_78)] shadow-[0_0_14px_oklch(0.82_0.15_78)]" />
          </motion.div>

          <div className="flex size-28 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur sm:size-32">
            <span className="flex font-display text-5xl font-bold tracking-tighter sm:text-6xl">
              {siteDefaults.initials.split('').map((letter, i) => (
                <motion.span
                  key={letter}
                  className="bg-gradient-to-br from-[oklch(0.78_0.17_285)] to-[oklch(0.84_0.15_78)] bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.15 + i * 0.12, duration: 0.7, ease: ease.out }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </div>
        </div>

        <div className="w-56 sm:w-72">
          <div className="h-px w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-[oklch(0.72_0.18_285)] to-[oklch(0.82_0.15_78)]"
              style={{ scaleX: barScale }}
            />
          </div>
          <p
            aria-live="polite"
            className="mt-4 h-4 text-center font-mono text-xs text-white/60"
          >
            <span className="text-[oklch(0.82_0.15_78)]">$</span> {status}
            <span className="ml-0.5 inline-block w-1.5 animate-blink bg-white/70 align-middle">&nbsp;</span>
          </p>
        </div>
      </motion.div>

      {/* Counter */}
      <motion.div
        className="relative flex items-end justify-between"
        exit={{ opacity: 0, transition: { duration: 0.3 } }}
      >
        <span className="hidden max-w-[12rem] font-mono text-xs leading-relaxed text-white/40 uppercase sm:block">
          Full Stack · AI · AWS
        </span>
        <span className="ml-auto font-display text-6xl leading-none font-bold tracking-tighter tabular-nums sm:text-9xl">
          <motion.span>{count}</motion.span>
          <span className="text-[oklch(0.82_0.15_78)]">%</span>
        </span>
      </motion.div>
    </motion.div>
  )
}

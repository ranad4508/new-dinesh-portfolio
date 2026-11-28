import { animate, useInView } from 'motion/react'
import { useEffect, useRef } from 'react'

interface CountUpProps {
  to: number
  decimals?: number
  suffix?: string
  duration?: number
  /** Delay (s) before counting starts once visible — lets entrance animations finish first. */
  delay?: number
}

/** Counts from 0 to `to` the first time it scrolls into view. Writes straight to the DOM (no re-renders). */
export function CountUp({ to, decimals = 0, suffix = '', duration = 1.6, delay = 0 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView || !ref.current) return
    const node = ref.current
    const controls = animate(0, to, {
      duration,
      delay,
      ease: 'easeOut',
      onUpdate: (v) => {
        node.textContent = `${v.toFixed(decimals)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, to, decimals, suffix, duration, delay])

  return (
    <span ref={ref}>
      {(0).toFixed(decimals)}
      {suffix}
    </span>
  )
}

import { motion, useInView } from 'motion/react'
import { Fragment, useRef } from 'react'

interface TextGenerateProps {
  text: string
  className?: string
  /** Seconds before the first word appears once in view. */
  delay?: number
}

/**
 * Aceternity-style "text generate": words fade in from a blur, one after another, when the
 * paragraph scrolls into view. The full text is exposed once to assistive tech.
 */
export function TextGenerate({ text, className, delay = 0 }: TextGenerateProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' })

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(' ').map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, y: 8, filter: 'blur(8px)' }}
              animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
              transition={{ delay: delay + i * 0.045, duration: 0.5, ease: 'easeOut' }}
            >
              {word}
            </motion.span>{' '}
          </Fragment>
        ))}
      </span>
    </p>
  )
}

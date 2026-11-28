import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

import { useFocusTrap } from '@/hooks/use-focus-trap'
import { useIsClient } from '@/hooks/use-is-client'
import { useLockScroll } from '@/hooks/use-lock-scroll'
import { cn, ease } from '@/lib/utils'

interface ModalProps {
  open: boolean
  onClose: () => void
  /** Accessible name when there is no visible heading to point at. */
  label?: string
  /** id of the visible heading inside `children`, preferred over `label`. */
  labelledBy?: string
  closeLabel?: string
  /** Sizing / shape of the panel (max width, radius, …). */
  className?: string
  children: ReactNode
}

function ModalPanel({ onClose, label, labelledBy, closeLabel = 'Close dialog', className, children }: Omit<ModalProps, 'open'>) {
  const panelRef = useRef<HTMLDivElement>(null)

  useLockScroll(true)
  useFocusTrap(panelRef, true)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-background/70 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={labelledBy ? undefined : label}
        aria-labelledby={labelledBy}
        tabIndex={-1}
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.4, ease: ease.out }}
        className={cn(
          'relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-border bg-surface shadow-2xl shadow-black/40 outline-none sm:rounded-3xl',
          className,
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="glass absolute top-4 right-4 z-10 flex size-10 items-center justify-center rounded-full transition-colors hover:bg-primary/20"
        >
          <X className="size-5" aria-hidden />
        </button>
        {children}
      </motion.div>
    </div>
  )
}

/**
 * Accessible dialog shell: rendered in a portal, traps focus, closes on Esc or backdrop click,
 * locks page scroll, and restores focus to the opener. Animates in and out.
 */
export function Modal({ open, ...panelProps }: ModalProps) {
  const isClient = useIsClient()
  if (!isClient) return null

  return createPortal(
    <AnimatePresence>{open && <ModalPanel key="modal" {...panelProps} />}</AnimatePresence>,
    document.body,
  )
}

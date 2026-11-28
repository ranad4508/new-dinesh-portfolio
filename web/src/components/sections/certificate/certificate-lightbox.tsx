import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useId } from 'react'

import { Modal } from '@/components/ui/modal'
import { cloudinaryUrl } from '@/lib/cloudinary'
import { formatMonthYear } from '@/lib/dates'
import type { Certificate } from '@/types'

interface CertificateLightboxProps {
  certificates: readonly Certificate[]
  /** Index of the open certificate, or null when closed. */
  index: number | null
  onIndexChange: (index: number) => void
  onClose: () => void
}

/** Full-size viewer with previous/next (buttons and arrow keys). */
export function CertificateLightbox({ certificates, index, onIndexChange, onClose }: CertificateLightboxProps) {
  const titleId = useId()
  const open = index !== null
  const total = certificates.length
  const certificate = open ? certificates[index] : undefined

  const go = (delta: number) => {
    if (index === null) return
    onIndexChange((index + delta + total) % total)
  }

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onIndexChange((index + 1) % total)
      if (e.key === 'ArrowLeft') onIndexChange((index - 1 + total) % total)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [index, total, onIndexChange])

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      closeLabel="Close certificate viewer"
      className="max-w-4xl"
    >
      {certificate && (
        <div className="flex min-h-0 flex-col">
          <div className="relative flex items-center justify-center bg-muted p-4 sm:p-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={certificate.id}
                src={cloudinaryUrl(certificate.image.publicId, { width: 1400 })}
                alt={certificate.image.alt}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="max-h-[58svh] w-auto max-w-full rounded-md object-contain shadow-xl shadow-black/20"
              />
            </AnimatePresence>

            {/* Side arrows on larger screens; on phones they move below the image so they never cover it. */}
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous certificate"
                  className="glass absolute top-1/2 left-3 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full transition-colors hover:bg-primary/20 sm:flex"
                >
                  <ChevronLeft className="size-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next certificate"
                  className="glass absolute top-1/2 right-3 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full transition-colors hover:bg-primary/20 sm:flex"
                >
                  <ChevronRight className="size-5" aria-hidden />
                </button>
              </>
            )}
          </div>

          {total > 1 && (
            <div className="flex items-center justify-center gap-3 border-b border-border py-3 sm:hidden">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous certificate"
                className="glass flex size-10 items-center justify-center rounded-full"
              >
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {(index ?? 0) + 1} / {total}
              </span>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next certificate"
                className="glass flex size-10 items-center justify-center rounded-full"
              >
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </div>
          )}

          <div className="flex flex-col gap-4 overflow-y-auto p-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="font-mono text-xs tracking-widest text-accent uppercase">
                {formatMonthYear(certificate.issueDate)}
                <span className="hidden sm:inline">
                  {' '}
                  · {(index ?? 0) + 1} / {total}
                </span>
              </p>
              <h3 id={titleId} className="mt-1.5 font-display text-xl font-bold sm:text-2xl">
                {certificate.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{certificate.issuer}</p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-4 text-sm">
              <a
                href={cloudinaryUrl(certificate.image.publicId, { width: 2400 })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                Open full size
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
              {certificate.credentialUrl && (
                <a
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-primary hover:underline"
                >
                  Verify
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}

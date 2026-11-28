import { Award, Building2, Maximize2 } from 'lucide-react'

import { CloudImage } from '@/components/ui/cloud-image'
import { Reveal } from '@/components/ui/reveal'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { formatMonthYear } from '@/lib/dates'
import type { Certificate } from '@/types'

interface CertificateCardProps {
  certificate: Certificate
  index: number
  onOpen: (id: string) => void
}

/** Grid card. The title is a stretched button, so the whole card opens the lightbox. */
export function CertificateCard({ certificate, index, onOpen }: CertificateCardProps) {
  return (
    <li>
      <Reveal delay={(index % 3) * 0.08} className="h-full">
        <SpotlightCard className="h-full">
          <article className="group/card flex h-full flex-col">
            <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-muted">
              <CloudImage
                image={certificate.image}
                sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                style={{ objectPosition: `50% ${certificate.thumbFocusY ?? 0}%` }}
                className="size-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
              />
              <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-background/70 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100 group-focus-within/card:opacity-100">
                <span className="glass flex size-9 items-center justify-center rounded-full">
                  <Maximize2 className="size-4" aria-hidden />
                </span>
              </div>
              <span className="glass absolute top-3 right-3 rounded-full px-2.5 py-1 font-mono text-[10px] tracking-wider">
                {formatMonthYear(certificate.issueDate)}
              </span>
            </div>

            <div className="relative flex flex-1 flex-col gap-3 p-5">
              <h3 className="flex gap-2 font-display text-lg leading-snug font-semibold">
                <Award className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
                <button
                  type="button"
                  onClick={() => onOpen(certificate.id)}
                  aria-label={`View certificate: ${certificate.title}`}
                  className="text-left after:absolute after:inset-0 after:z-[1] after:content-[''] focus-visible:outline-offset-8"
                >
                  {certificate.title}
                </button>
              </h3>

              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Building2 className="size-3.5 shrink-0" aria-hidden />
                {certificate.issuer}
                {certificate.duration && ` · ${certificate.duration}`}
              </p>

              <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
                {certificate.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-background/50 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </SpotlightCard>
      </Reveal>
    </li>
  )
}

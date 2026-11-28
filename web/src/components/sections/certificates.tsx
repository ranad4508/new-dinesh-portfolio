import { useCallback, useState } from 'react'

import { SectionHeading } from '@/components/ui/section-heading'
import { useContent } from '@/content/use-content'

import { CertificateCard } from './certificate/certificate-card'
import { CertificateLightbox } from './certificate/certificate-lightbox'
import { FeaturedCertificate } from './certificate/featured-certificate'

export function Certificates() {
  const { certificates } = useContent()
  const [featured, ...others] = certificates
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const open = useCallback(
    (id: string) => setOpenIndex(certificates.findIndex((c) => c.id === id)),
    [certificates],
  )
  const close = useCallback(() => setOpenIndex(null), [])

  return (
    <section id="certificates" className="relative isolate py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 -left-40 size-[26rem] rounded-full bg-accent/10 blur-[130px]" />
        <div className="absolute -right-40 bottom-20 size-[26rem] rounded-full bg-tertiary/10 blur-[130px]" />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow="05 — Certificates"
          title={
            <>
              Always <span className="text-gradient">learning, on record</span>
            </>
          }
          description="Courses and certificates that back up the skills above — click any one to view it in full."
        />

        <div className="mt-14 space-y-5">
          {featured && <FeaturedCertificate certificate={featured} onOpen={open} />}

          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {others.map((certificate, i) => (
              <CertificateCard key={certificate.id} certificate={certificate} index={i} onOpen={open} />
            ))}
          </ul>
        </div>
      </div>

      <CertificateLightbox
        certificates={certificates}
        index={openIndex}
        onIndexChange={setOpenIndex}
        onClose={close}
      />
    </section>
  )
}

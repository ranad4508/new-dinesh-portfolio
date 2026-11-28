import { AlertTriangle, RefreshCw } from 'lucide-react'

import { buttonStyles } from '@/components/ui/button-styles'
import { siteDefaults } from '@/config/site'

interface ErrorScreenProps {
  message: string
  onRetry: () => void
}

/** Shown only when there is no cached content and Sanity can't be reached. */
export function ErrorScreen({ message, onRetry }: ErrorScreenProps) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-center">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-danger/12 ring-1 ring-danger/30">
        <AlertTriangle className="size-8 text-danger" aria-hidden />
      </span>
      <div className="max-w-md space-y-2">
        <h1 className="font-display text-3xl font-bold">Couldn&apos;t load the portfolio</h1>
        <p className="text-muted-foreground">{message}</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={onRetry} className={buttonStyles({ variant: 'primary' })}>
          <RefreshCw className="size-4" aria-hidden />
          Try again
        </button>
        <a href={`mailto:${siteDefaults.email}`} className={buttonStyles({ variant: 'outline' })}>
          Email me instead
        </a>
      </div>
    </main>
  )
}

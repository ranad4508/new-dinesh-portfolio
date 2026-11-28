'use client'

import { useEffect } from 'react'

import { ErrorScreen } from '@/components/layout/error-screen'

/** Shown if the content can't be loaded and there is no previously generated page to fall back on. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <ErrorScreen
      message="The content couldn't be loaded right now. Please try again in a moment."
      onRetry={reset}
    />
  )
}

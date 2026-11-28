import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/unbounded'
import './globals.css'

import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

/**
 * Runs before first paint, so there is no flash of the wrong theme or of the page before the intro:
 *  - applies the saved theme (dark by default),
 *  - decides whether to play the intro (once per session; never for users who prefer reduced motion).
 * A safety timer lifts the cover if the app never hydrates.
 */
const bootScript = `
try {
  var d = document.documentElement;
  var saved = localStorage.getItem('theme');
  d.classList.toggle('dark', saved ? saved === 'dark' : true);
  var skip = sessionStorage.getItem('portfolio:preloaded') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  d.dataset.intro = skip ? 'skip' : 'show';
  setTimeout(function () { if (d.dataset.intro === 'show') d.dataset.intro = 'skip'; }, 10000);
} catch (e) {
  document.documentElement.classList.add('dark');
  document.documentElement.dataset.intro = 'skip';
}
`

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
}

export const viewport: Viewport = {
  themeColor: '#0a0816',
  colorScheme: 'dark light',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: the boot script legitimately changes <html>'s class and data-intro before React hydrates.
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/*
          A plain inline <script> in <head> on purpose (same pattern as next-themes): it is parser-blocking, so it runs
          before first paint. `next/script` (even `beforeInteractive`) is injected later by Next's loader, which would let
          first-time visitors see the page flash before the intro, and light-theme users a flash of dark.
          (React logs a dev-only warning if the root layout is ever re-rendered on the client after an error; harmless.)
        */}
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{'#boot-cover{display:none!important}'}</style>
        </noscript>
      </head>
      <body>
        <div id="boot-cover" aria-hidden />
        {children}
      </body>
    </html>
  )
}

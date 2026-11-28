'use client'

import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** False while server-rendering and during hydration, true afterwards — for anything that needs `document`/`window`. */
export function useIsClient(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false)
}

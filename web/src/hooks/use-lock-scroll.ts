import { useEffect } from 'react'

/** Prevents page scrolling while `locked` is true (modals, mobile menu, preloader). */
export function useLockScroll(locked: boolean): void {
  useEffect(() => {
    if (!locked) return
    const { overflow } = document.documentElement.style
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = overflow
    }
  }, [locked])
}

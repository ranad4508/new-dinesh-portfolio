'use client'

import { createContext, useContext } from 'react'

import type { SiteContent } from '@/types'

const ContentContext = createContext<SiteContent | null>(null)

export const ContentProvider = ContentContext.Provider

/** The site content, loaded on the server and handed to the client tree. */
export function useContent(): SiteContent {
  const content = useContext(ContentContext)
  if (!content) throw new Error('useContent must be used inside <ContentProvider>')
  return content
}

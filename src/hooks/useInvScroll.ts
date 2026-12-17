import { createContext, useContext } from 'react'
import { useScroll } from 'framer-motion'
import type { RefObject } from 'react'

// The invitation scrolls inside a fixed container (like the original), so every
// scroll-linked animation must read that container instead of the window.
export const ScrollRootContext = createContext<RefObject<HTMLDivElement | null> | null>(null)
export const OpenedContext = createContext(false)

export function useInvScroll(opts: Parameters<typeof useScroll>[0] = {}) {
  const container = useContext(ScrollRootContext)
  return useScroll(container ? { ...opts, container } : opts)
}

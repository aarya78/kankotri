import { useEffect, useRef, useState } from 'react'

export function useMusic(src: string) {
  const a = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const el = new Audio(src)
    el.loop = true
    el.preload = 'none'
    el.onplay = () => setPlaying(true)
    el.onpause = () => setPlaying(false)
    a.current = el
    return () => { el.pause(); a.current = null }
  }, [src])
  return {
    playing,
    play: () => { void a.current?.play().catch(() => {}) },
    toggle: () => { const el = a.current; if (el) { if (el.paused) void el.play().catch(() => {}); else el.pause() } },
  }
}

import { useEffect, useState } from 'react'

export function useCountdown(target: string) {
  const [ms, setMs] = useState<number | null>(null)
  useEffect(() => {
    const tick = () => setMs(Math.max(0, new Date(target).getTime() - Date.now()))
    const t = window.setTimeout(tick, 0)
    const i = window.setInterval(tick, 1000)
    return () => { clearTimeout(t); clearInterval(i) }
  }, [target])
  if (ms === null) return { ms, parts: [null, null, null, null] as (number | null)[] }
  const s = Math.floor(ms / 1000)
  return { ms, parts: [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60] as (number | null)[] }
}

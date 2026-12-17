import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Reveal, Title } from './ui'
import type { Invitation } from '../../data/invitation'

const TILT = [-3, 2.5, -1.5, 3, -2.5, 1.5, -3, 2]

export function PhotoAlbum({ invite }: { invite: Invitation }) {
  const photos = invite.gallery
  const [open, setOpen] = useState<number | null>(null)
  const [idx, setIdx] = useState(0)
  const strip = useRef<HTMLDivElement>(null)
  const s = invite.strings
  if (!photos.length) return null
  const step = (d: number) => setOpen((t) => (t === null ? t : (t + d + photos.length) % photos.length))
  return (
    <section className="relative px-0 py-[10cqw] px-[var(--kk-side)] !px-0">
      <Reveal className="px-[12cqw]"><Title kicker={s.momentsKicker}>{s.momentsTitle}</Title></Reveal>
      <Reveal delay={0.1}>
        <div ref={strip} onScroll={() => { const e = strip.current, f = e?.firstElementChild as HTMLElement | null; if (e && f) setIdx(Math.round(e.scrollLeft / (f.offsetWidth + 16))) }}
          className="no-scrollbar mt-[8cqw] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[19cqw] pt-[3cqw] pb-[6cqw]">
          {photos.map((src, n) => (
            <motion.button key={src} type="button" onClick={() => setOpen(n)} whileTap={{ scale: 0.97 }} aria-label={`Open photo ${n + 1} of ${photos.length}`}
              className="w-[62cqw] shrink-0 snap-center rounded-[1.5cqw] bg-white p-[2.4cqw] pb-[9cqw] text-left shadow-[0_3cqw_8cqw_-3cqw_rgba(40,20,10,.45)]" style={{ rotate: `${TILT[n % TILT.length]}deg` }}>
              <img src={src} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-[0.6cqw] object-cover" />
            </motion.button>
          ))}
        </div>
        <div className="flex justify-center gap-[1.5cqw]" aria-hidden>
          {photos.map((_, n) => <span key={n} className={`h-[1.4cqw] rounded-full bg-current transition-all ${n === idx ? 'w-[5cqw] opacity-80' : 'w-[1.4cqw] opacity-25'}`} />)}
        </div>
      </Reveal>
      <AnimatePresence>
        {open !== null && (
          <motion.div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label="Photo viewer">
            <motion.img key={photos[open]} src={photos[open]} alt="" className="max-h-[82vh] max-w-full rounded-lg object-contain shadow-2xl" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} drag="x" dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, t) => { if (Math.abs(t.offset.x) > 60) step(t.offset.x < 0 ? 1 : -1) }} onClick={(e) => e.stopPropagation()} />
            {photos.length > 1 && [-1, 1].map((d) => (
              <button key={d} type="button" aria-label={d < 0 ? 'Previous photo' : 'Next photo'} onClick={(e) => { e.stopPropagation(); step(d) }} className={`absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-xl text-white ${d < 0 ? 'left-3' : 'right-3'}`}>{d < 0 ? '‹' : '›'}</button>
            ))}
            <p className="absolute bottom-6 text-sm text-white/70">{open + 1} / {photos.length} · tap outside to close</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

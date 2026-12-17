import { useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform, type AnimationPlaybackControls } from 'framer-motion'
import { ART, C, EASE, Reveal, Section, Title, ls } from './ui'
import { fmt } from '../../lib/format'
import type { Invitation } from '../../data/invitation'

function Confetti() {
  const bits = useRef(
    (() => {
      let a = 77
      const r = () => ((a = (16807 * a) % 0x7fffffff) - 1) / 0x7ffffffe
      return Array.from({ length: 36 }, (_, i) => {
        const [e, t, s, u] = [r(), r(), r(), r()]
        return { x: 100 * e, delay: 0.7 * t, dur: 2.2 + 1.5 * s, rot: 360 * u, sway: (s - 0.5) * 12, kind: i % 3 === 0 ? 'mirror' : i % 2 ? 'marigold' : 'petal' }
      })
    })(),
  ).current
  return (
    <div className="pointer-events-none absolute inset-x-0 -top-[6cqw] bottom-[-30cqw] overflow-hidden" aria-hidden>
      {bits.map((b, i) => (
        <motion.span key={i} className="absolute top-0 block" style={{ left: `${b.x}%`, width: b.kind === 'mirror' ? '2.2cqw' : '2.8cqw', height: b.kind === 'mirror' ? '2.2cqw' : '3.2cqw', borderRadius: b.kind === 'mirror' ? 999 : '70% 30% 70% 30%', background: b.kind === 'mirror' ? '#e6ebee' : b.kind === 'marigold' ? '#f39a1e' : '#e35d6a', boxShadow: b.kind === 'mirror' ? `0 0 0 0.4cqw ${C.gold}` : undefined }}
          initial={{ y: 0, rotate: b.rot, opacity: 0 }}
          animate={{ y: '120cqw', x: ['0cqw', `${b.sway}cqw`, `${-b.sway / 2}cqw`], rotate: b.rot + 280, opacity: [0, 1, 1, 0] }}
          transition={{ duration: b.dur, delay: b.delay, ease: 'linear', times: [0, 0.1, 0.85, 1] }} />
      ))}
    </div>
  )
}

const slicePath = (i: number) => {
  const a0 = 45 * i - 22.5, a1 = 45 * i + 22.5
  const pts = [0, 0.25, 0.5, 0.75, 1].map((k) => { const t = ((a0 + (a1 - a0) * k) * Math.PI) / 180; return `${(50 + 72 * Math.sin(t)).toFixed(2)}% ${(50 - 72 * Math.cos(t)).toFixed(2)}%` })
  return `polygon(50% 50%, ${pts.join(', ')})`
}

/** Inlaid marble wheel: spin it a full turn (or tap the link) to scatter the petals and reveal the date. */
export function DateWheel({ invite }: { invite: Invitation }) {
  const reduced = !!useReducedMotion()
  const [shown, setShown] = useState(false)
  const rot = useMotionValue(0)
  const prog = useMotionValue(0)
  const box = useRef<HTMLDivElement>(null)
  const drag = useRef<{ a: number; t: number; v: number; moved: number } | null>(null)
  const spin = useRef<AnimationPlaybackControls | null>(null)
  const ring = useTransform(prog, (e) => `conic-gradient(from 0deg, ${C.gold} ${360 * Math.min(1, e / 360)}deg, rgba(168,129,47,.18) 0deg)`)
  const hintOp = useTransform(prog, [0, 60], [1, 0.35])
  const s = invite.strings
  const reveal = () => { spin.current?.stop(); setShown(true); navigator.vibrate?.(20) }
  const add = (d: number) => { prog.set(prog.get() + Math.abs(d)); if (prog.get() >= 360) reveal() }
  const angle = (e: React.PointerEvent) => { const r = box.current!.getBoundingClientRect(); return (180 * Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2))) / Math.PI }
  const fling = (k: number) => {
    let last = rot.get()
    spin.current = animate(rot, last + 750 * k, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => { add(v - last); last = v } })
  }
  const ev = invite.events.find((e) => e.start === invite.date)
  const time = ev ? fmt.time(ev.start) : fmt.time(invite.date)
  return (
    <Section className="pt-[8cqw] pb-[4cqw]">
      <Reveal><Title kicker={s.scratchKicker} plain>{s.scratchTitle}</Title></Reveal>
      <Reveal delay={0.1} className="relative mt-[4cqw] flex w-full flex-col items-center">
        <div className="relative aspect-square w-[60cqw]">
          <div className="absolute inset-[14%] flex flex-col items-center justify-center rounded-full" style={{ background: C.ivory, boxShadow: `0 0 0 0.6cqw ${C.gold}, 0 0 0 1.3cqw ${C.cream}, 0 0 0 1.6cqw ${C.goldLight}` }}>
            <p className="inv-label text-[2.6cqw] font-semibold" style={{ color: C.green, ...ls(0.22) }}>{fmt.weekday(invite.date)}</p>
            <p className="inv-label text-[15cqw] leading-none font-semibold" style={{ color: C.maroon, letterSpacing: 0 }}>{fmt.day(invite.date)}</p>
            <p className="inv-label mt-[0.6cqw] text-[2.5cqw] font-semibold" style={{ color: C.brown, ...ls(0.12) }}>{fmt.month(invite.date)} {fmt.year(invite.date)}</p>
          </div>
          {!shown && <motion.div aria-hidden className="pointer-events-none absolute -inset-[3%] rounded-full" style={{ background: ring, maskImage: 'radial-gradient(circle, transparent 66%, #000 67.5%, #000 70%, transparent 71.5%)', WebkitMaskImage: 'radial-gradient(circle, transparent 66%, #000 67.5%, #000 70%, transparent 71.5%)' }} />}
          <div ref={box} role="button" tabIndex={0} aria-label={s.spinToReveal}
            className={`absolute inset-0 touch-none select-none ${shown ? 'pointer-events-none' : 'cursor-grab active:cursor-grabbing'}`}
            onPointerDown={(e) => { if (shown) return; spin.current?.stop(); e.currentTarget.setPointerCapture(e.pointerId); drag.current = { a: angle(e), t: performance.now(), v: 0, moved: 0 } }}
            onPointerMove={(e) => {
              const d = drag.current; if (!d) return
              const a = angle(e); let delta = a - d.a
              if (delta > 180) delta -= 360
              if (delta < -180) delta += 360
              const now = performance.now()
              d.v = delta / Math.max(8, now - d.t); d.a = a; d.t = now; d.moved += Math.abs(delta)
              rot.set(rot.get() + delta); add(delta)
            }}
            onPointerUp={() => {
              const d = drag.current; drag.current = null
              if (!d || shown) return
              const rest = Math.max(0, 360 - prog.get()) + 40
              const k = d.moved < 6 || Math.abs(d.v) < 0.25 ? rest / 750 : Math.max(-1.4, 1.2 * Math.min(1.4, d.v))
              fling(Math.sign(k || 1) * Math.max(Math.abs(k), rest / 750))
            }}
            onPointerCancel={() => (drag.current = null)}
            onDragStart={(e) => e.preventDefault()}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fling((Math.max(0, 360 - prog.get()) + 40) / 750) } }}>
            <motion.div className="absolute inset-0" style={{ rotate: rot }}>
              {Array.from({ length: 8 }, (_, i) => {
                const r = (45 * i * Math.PI) / 180
                return (
                  <motion.div key={i} className="absolute inset-0" style={{ clipPath: slicePath(i) }} initial={false}
                    animate={shown ? { x: `${70 * Math.sin(r)}%`, y: `${-(70 * Math.cos(r))}%`, rotate: (i % 2 ? 1 : -1) * 50, opacity: 0 } : { x: '0%', y: '0%', rotate: 0, opacity: 1 }}
                    transition={shown ? { duration: reduced ? 0 : 1.1, ease: EASE } : { duration: 0 }}>
                    <img src={ART('kankotri2-disc.webp')} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full object-contain select-none" />
                  </motion.div>
                )
              })}
            </motion.div>
            <AnimatePresence>
              {!shown && (
                <motion.svg key="boss" viewBox="0 0 24 24" exit={{ scale: 0, opacity: 0 }} transition={{ duration: 0.4 }} className="pointer-events-none absolute top-1/2 left-1/2 size-[7cqw] -translate-x-1/2 -translate-y-1/2" fill="none" stroke={C.gold} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M20 12a8 8 0 1 1-2.3-5.6" /><path d="M20 4v4.5h-4.5" />
                </motion.svg>
              )}
            </AnimatePresence>
          </div>
        </div>
        {shown && !reduced && <Confetti />}
        <AnimatePresence initial={false} mode="wait">
          {shown ? (
            <motion.div key="more" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4, ease: EASE }} className="mt-[3cqw] flex flex-col items-center">
              <p className="kk-line inv-script text-[9cqw] leading-tight" style={{ color: C.maroon }}>{time}</p>
              <p className="inv-serif text-[4.2cqw] font-semibold" style={{ color: C.brown }}>{invite.city}</p>
            </motion.div>
          ) : (
            <motion.div key="hint" className="mt-[4cqw] flex flex-col items-center" style={{ opacity: hintOp }}>
              <p className="inv-label text-[2.6cqw] font-semibold" style={{ color: C.maroon, ...ls(0.16) }}>{s.spinToReveal}</p>
              <button type="button" onClick={reveal} className="inv-serif mt-[1.5cqw] text-[3.4cqw] italic underline underline-offset-4" style={{ color: C.brown, textDecorationColor: C.gold }}>{s.revealInstead}</button>
            </motion.div>
          )}
        </AnimatePresence>
      </Reveal>
    </Section>
  )
}

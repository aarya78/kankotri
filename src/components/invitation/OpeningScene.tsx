import { useContext, useEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'framer-motion'
import { ART, C, Img, Stage, SCREEN_H, ls } from './ui'
import { OpenedContext, useInvScroll } from '../../hooks/useInvScroll'
import { fmt } from '../../lib/format'
import type { Invitation } from '../../data/invitation'

// Deterministic PRNG so stars / fireflies / petals match the original layout every load.
const rand = (n: number, seed: number) => {
  let a = seed
  const s = () => ((a = (16807 * a) % 0x7fffffff) - 1) / 0x7ffffffe
  return Array.from({ length: n }, () => [s(), s(), s(), s()] as const)
}
const STARS = rand(64, 7).map(([e, t, a, s]) => ({ x: 0.2 + 0.6 * e, y: 0.07 + 0.36 * t, s: 0.18 + 0.32 * a, d: 3 * s }))
const FLIES = rand(16, 23).map(([e, t, a, s]) => ({ x: 0.14 + 0.72 * e, y: 0.5 + 0.2 * t, dur: 5 + 5 * a, delay: 4 * s, dx: (a - 0.5) * 8, dy: (s - 0.5) * 6 }))
const PETALS = rand(26, 11).map(([e, t, a, s]) => ({ x: 0.04 + 0.92 * e, delay: 7 * t, dur: 7 + 5 * a, sway: (s - 0.5) * 14, hue: s > 0.45 ? '#f39a1e' : '#f6c12c', size: 1.3 + 1.1 * a }))
const DIYAS = [
  { x: 0.5, y: 0.693 }, { x: 0.4, y: 0.703 }, { x: 0.6, y: 0.703 }, { x: 0.31, y: 0.714 },
  { x: 0.69, y: 0.714 }, { x: 0.35, y: 0.75 }, { x: 0.65, y: 0.75 },
]
const BIRDS = [
  { dx: 0, dy: 0, s: 1 }, { dx: -0.05, dy: 0.018, s: 0.8 }, { dx: -0.03, dy: -0.016, s: 0.85 },
  { dx: -0.1, dy: 0.006, s: 0.7 }, { dx: -0.085, dy: -0.022, s: 0.65 },
]

function Diya({ x, y, t, at, dim }: { x: number; y: number; t: MotionValue<number>; at: number; dim: MotionValue<number> }) {
  const lit = useTransform(t, at < 0 ? [0, 1] : [at, at + 0.25], at < 0 ? [1, 1] : [0, 1])
  const o = useTransform([lit, dim], ([a, b]: number[]) => a * b)
  return (
    <div className="kk-bob absolute" style={{ left: `${100 * x}%`, top: `${100 * y}%`, width: `${4.4 * (0.75 + (y - 0.69) * 4)}cqw`, transform: 'translate(-50%, -60%)', animationDelay: `${3 * x}s` }}>
      <motion.div className="absolute top-[60%] left-1/2 h-[70%] w-[260%] -translate-x-1/2 rounded-[50%] mix-blend-screen" style={{ opacity: o, background: 'radial-gradient(ellipse, rgba(255,190,90,.55), rgba(255,170,70,0) 70%)' }} />
      <motion.div className="absolute bottom-[45%] left-1/2 aspect-[1/2] w-[34%] -translate-x-1/2" style={{ opacity: o }}>
        <div className="kk-flame size-full rounded-[50%_50%_45%_45%/65%_65%_35%_35%]" style={{ background: 'radial-gradient(ellipse at 50% 75%, #fffbe0 0%, #ffd15c 38%, #ff8a1f 72%, rgba(255,90,20,0) 100%)', boxShadow: '0 0 2.4cqw 0.9cqw rgba(255,178,70,.75)' }} />
      </motion.div>
      <svg viewBox="0 0 40 16" className="relative block w-full" aria-hidden>
        <path d="M2 4 Q20 10 38 4 Q34 15 20 15 Q6 15 2 4 Z" fill="#9a4a22" />
        <path d="M2 4 Q20 10 38 4" fill="none" stroke="#c9733a" strokeWidth="1.4" />
        <path d="M8 9 Q20 12.5 32 9" fill="none" stroke="#e8b04a" strokeWidth=".9" opacity=".8" />
      </svg>
    </div>
  )
}

function NameLine({ text, size, leading }: { text: string; size: string; leading: string }) {
  return (
    <div className="-mx-[7cqw] self-stretch text-center" style={{ fontSize: size }}>
      <p data-fit-line data-kk-name className="px-[0.3em] py-[0.12em] whitespace-nowrap" style={{ lineHeight: leading }}>{text}</p>
    </div>
  )
}
function Names({ a, b }: { a: string; b: string }) {
  const len = Math.max(a.length, b.length)
  const size = `${len > 10 ? 10 : len > 7 ? 11.5 : 13}cqw`
  return (
    <div className="inv-script flex flex-col items-center">
      <NameLine text={a} size={size} leading="1.1" />
      <p className="inv-serif my-[0.4cqw] px-[0.3em] leading-[1.1] italic" style={{ fontSize: '8cqw' }}>&amp;</p>
      <NameLine text={b} size={size} leading="1.1" />
    </div>
  )
}

export function OpeningScene({ invite }: { invite: Invitation }) {
  const opened = useContext(OpenedContext)
  const reduced = !!useReducedMotion()
  const [initiallyOpen] = useState(opened)
  const still = reduced || initiallyOpen
  const g = useMotionValue(still ? 7.2 : 0) // master timeline, seconds
  const [done, setDone] = useState(still)

  useEffect(() => {
    if (!opened || still) return
    const ctl = animate(g, 7.2, { duration: 7.2, ease: 'linear' })
    const t = window.setTimeout(() => setDone(true), 7200)
    return () => { ctl.stop(); clearTimeout(t) }
  }, [opened, still, g])

  const sec = useRef<HTMLElement>(null)
  const { scrollYProgress: y } = useInvScroll({ target: sec, offset: ['start start', 'end end'] })
  const sticky = !reduced
  const nameOp = useTransform(y, [0, 0.12], [1, 0])
  const nameY = useTransform(y, [0, 0.12], ['0cqw', '-8cqw'])
  const heroOp = useTransform(y, [0.03, 0.18], [1, 0])

  const nightSky = useTransform(g, [1.8, 3.6], [1, 0])
  const sunrise = useTransform(g, [1.8, 3, 4.4, 5.8], [0, 1, 1, 0])
  const nightImg = useTransform(g, [2.1, 4.8], [1, 0])
  const lamps = useTransform(g, [0, 0.3, 1.8, 2.8, 4.6], [0.32, 0.55, 1, 1, 0])
  const reveal = useTransform(g, [0.25, 1.9], [0, 140])
  const lampMask = useTransform(reveal, (e) => `radial-gradient(circle at 50% 46%, #000 ${e}%, transparent ${e + 18}%)`)
  const sunTop = useTransform(g, [1.9, 5.6], ['56%', '39.5%'])
  const sunOp = useTransform(g, [1.9, 2.4], [0, 1])
  const sunScale = useTransform(g, [1.9, 5.6], [1.3, 0.8])
  const sunDisc = useTransform(g, [5, 7], [1, 0.18])
  const rays = useTransform(g, [2.4, 3.8, 6.4], [0, 0.6, 0.22])
  const warm = useTransform(g, [2.2, 3.5, 5, 6.4], [0, 0.6, 0.35, 0])
  const moon = useTransform(g, [1.6, 2.8], [1, 0])
  const glow = useTransform(g, [0.2, 1.6, 2.6, 4.2], [0, 0.55, 0.45, 0])
  const flies = useTransform(g, [1.8, 3.2], [1, 0])
  const goldNames = useTransform(g, [3, 3.9], [1, 0])
  const darkNames = useTransform(g, [2.4, 3.5], [0, 1])
  const dateOp = useTransform(g, [4.6, 5.6], [0, 1])
  const dateY = useTransform(g, [4.6, 5.6], [8, 0])
  const birdL = useTransform(g, [2.6, 7.2], ['12%', '98%'])
  const birdT = useTransform(g, [2.6, 7.2], ['41%', '33.5%'])
  const birdOp = useTransform(g, [2.6, 3, 6.6, 7.2], [0, 0.75, 0.75, 0])
  const petalsOp = useTransform(g, [3.6, 4.2], [0, 1])
  const diyaDim = useTransform(g, [4.4, 6], [1, 0.5])

  const anim = !still // eu: opening animation layers exist
  const dateLine = `${fmt.day(invite.date)} ${fmt.month(invite.date)} ${fmt.year(invite.date)} · ${invite.city}`
  const stage = (
    <div className="absolute inset-0 overflow-hidden bg-[#070b22]">
      <h1 className="sr-only">{`${invite.bride.first} & ${invite.groom.first}`}</h1>
      <Stage className="@container">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #8fc0ea 0%, #a4cdee 30%, #c9e2f3 48%, #dcebf3 60%)' }} />
        {anim && (
          <>
            <motion.div className="absolute inset-0" style={{ opacity: sunrise, background: 'linear-gradient(180deg, #2b2f6b 0%, #7d4f86 18%, #e98a72 34%, #f8c27c 44%, #fde3a6 52%)' }} />
            <motion.div className="absolute inset-0" style={{ opacity: nightSky, background: 'linear-gradient(180deg, #050925 0%, #0d1540 26%, #1d2457 42%, #3b2f62 52%)' }}>
              {STARS.map((s, i) => <span key={i} className="kk-star absolute rounded-full bg-white" style={{ left: `${100 * s.x}%`, top: `${100 * s.y}%`, width: `${s.s}cqw`, height: `${s.s}cqw`, animationDelay: `${s.d}s` }} />)}
            </motion.div>
            <motion.div className="absolute" style={{ opacity: moon, left: '68%', top: '11%', width: '7cqw', height: '7cqw', borderRadius: '50%', boxShadow: '1.4cqw -0.9cqw 0 0 #f5e6b8', filter: 'drop-shadow(0 0 2cqw rgba(245,230,184,.45))' }} />
          </>
        )}
        {/* sun */}
        <motion.div className="absolute left-1/2" style={{ top: sunTop, opacity: sunOp, scale: sunScale, x: '-50%', y: '-50%' }}>
          <motion.div className="kk-rays absolute top-1/2 left-1/2 size-[150cqw] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ opacity: rays, background: 'repeating-conic-gradient(from 0deg, rgba(255,236,180,.55) 0deg 4deg, rgba(255,236,180,0) 4deg 15deg)', maskImage: 'radial-gradient(circle, #000 0%, transparent 62%)', WebkitMaskImage: 'radial-gradient(circle, #000 0%, transparent 62%)' }} />
          <div className="absolute top-1/2 left-1/2 size-[70cqw] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,226,150,.9) 0%, rgba(255,190,110,.45) 22%, rgba(255,170,90,0) 60%)' }} />
          <motion.div className="relative size-[15cqw] rounded-full" style={{ opacity: sunDisc, background: 'radial-gradient(circle at 45% 40%, #fffbe8 0%, #ffe9a8 45%, #ffc45e 100%)', boxShadow: '0 0 6cqw 2cqw rgba(255,214,130,.8)' }} />
        </motion.div>
        <Img src={ART('kankotri2-day.webp')} priority alt="A Gujarati palace beyond a garden, seen through a carved marble arch with a mirror-work toran and two peacocks" />
        {anim && !done && (
          <>
            <motion.div className="absolute inset-0" style={{ opacity: nightImg }}><Img src={ART('kankotri2-night.webp')} priority /></motion.div>
            <motion.div className="absolute inset-0 mix-blend-screen kk-flicker" style={{ opacity: lamps, maskImage: lampMask, WebkitMaskImage: lampMask }}><Img src={ART('kankotri2-lamps.webp')} priority /></motion.div>
            <motion.div className="pointer-events-none absolute inset-0 mix-blend-screen" style={{ opacity: glow, background: 'radial-gradient(ellipse 60% 22% at 50% 47%, rgba(255,186,96,.7), rgba(255,150,60,.18) 55%, rgba(255,150,60,0) 80%)' }} />
            <motion.div className="pointer-events-none absolute inset-0" style={{ opacity: flies }}>
              {FLIES.map((f, i) => <span key={i} className="kk-fly absolute size-[0.9cqw] rounded-full bg-[#fff1a8]" style={{ left: `${100 * f.x}%`, top: `${100 * f.y}%`, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`, ['--dx' as string]: `${f.dx}cqw`, ['--dy' as string]: `${f.dy}cqw` }} />)}
            </motion.div>
            <motion.div className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ opacity: warm, background: 'linear-gradient(180deg, #ffb35c 0%, #ff9b4a 45%, #ffcf8a 100%)' }} />
          </>
        )}
        {DIYAS.map((d, i) => <Diya key={i} x={d.x} y={d.y} t={g} at={i === 0 ? -1 : 0.15 + 0.13 * i} dim={diyaDim} />)}
        {anim && (
          <motion.div className="absolute" style={{ left: birdL, top: birdT, opacity: birdOp }}>
            {BIRDS.map((b, i) => (
              <svg key={i} viewBox="0 0 24 10" className="kk-bird absolute" style={{ left: `${100 * b.dx}cqw`, top: `${100 * b.dy}cqw`, width: `${3.4 * b.s}cqw`, animationDelay: `${0.13 * i}s` }} aria-hidden>
                <path d="M1 6 Q6 0 12 6 Q18 0 23 6" fill="none" stroke="#3a2638" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            ))}
          </motion.div>
        )}
        {anim && opened && (
          <motion.div className="pointer-events-none absolute inset-0 overflow-hidden" style={{ opacity: petalsOp }}>
            {PETALS.map((p, i) => <span key={i} className="kk-petal absolute top-0 rounded-[50%_50%_50%_50%/60%_60%_40%_40%]" style={{ left: `${100 * p.x}%`, width: `${p.size}cqw`, height: `${1.5 * p.size}cqw`, background: `radial-gradient(circle at 40% 35%, #ffe08a, ${p.hue})`, animationDelay: `${3.6 + p.delay}s`, animationDuration: `${p.dur}s`, ['--sway' as string]: `${p.sway}cqw` }} />)}
          </motion.div>
        )}
        {/* names + date */}
        <motion.div className="absolute inset-x-[16%] top-[11.5%] text-center" style={sticky ? { opacity: nameOp, y: nameY } : undefined}>
          <div className="relative">
            {anim && (
              <motion.div style={{ opacity: goldNames, color: C.goldLight, textShadow: '0 0 3cqw rgba(243,212,139,.4)' }}>
                <Names a={invite.bride.first} b={invite.groom.first} />
              </motion.div>
            )}
            <motion.div className={`kk-name ${anim ? 'absolute inset-0' : ''} ${done && anim ? 'kk-shine' : ''}`} style={anim ? { opacity: darkNames } : undefined}>
              <Names a={invite.bride.first} b={invite.groom.first} />
            </motion.div>
          </div>
          <motion.p className="inv-label mt-[2.4cqw] text-[2.8cqw] font-semibold whitespace-nowrap" style={{ color: '#5a1726', textShadow: '0 0 0.8cqw rgba(255,250,240,1), 0 0 1.8cqw rgba(255,250,240,.95), 0 0 3.5cqw rgba(255,250,240,.85)', ...ls(0.16), ...(anim ? { opacity: dateOp, y: dateY } : {}) }}>
            {dateLine}
          </motion.p>
        </motion.div>
      </Stage>
    </div>
  )

  return sticky ? (
    <section ref={sec} className="relative z-[1] w-full" style={{ height: `calc(${SCREEN_H} * 1.45)` }}>
      <motion.div className="pointer-events-none sticky top-0 w-full overflow-hidden" style={{ height: SCREEN_H, opacity: heroOp }}>{stage}</motion.div>
    </section>
  ) : (
    <section ref={sec} className="relative h-[var(--screen-h,100dvh)] w-full overflow-hidden">{stage}</section>
  )
}


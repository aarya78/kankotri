import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'framer-motion'
import { ART, C, Reveal, Section, STAR, Title, ls } from './ui'
import { useInvScroll } from '../../hooks/useInvScroll'
import { fmt, calendarUrl, directionsUrl } from '../../lib/format'
import type { Invitation, InvEvent } from '../../data/invitation'

const linkBase = 'inline-flex items-center gap-[1.2cqw] text-[3.3cqw] font-semibold underline underline-offset-[0.8cqw] decoration-[0.25cqw] active:opacity-70 transition'

function Actions({ e, invite, align }: { e: InvEvent; invite: Invitation; align: 'start' | 'end' }) {
  const pin = <svg viewBox="0 0 24 24" className="size-[1.1em]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
  const cal = <svg viewBox="0 0 24 24" className="size-[1.1em]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
  return (
    <div data-event-actions className={`mt-[2.5cqw] flex flex-col gap-[1.6cqw] ${align === 'start' ? 'items-start' : 'items-end'}`} style={{ fontFamily: 'var(--inv-serif)' }}>
      <a href={directionsUrl(e.venue, e.address, invite.city, e.mapUrl)} target="_blank" rel="noreferrer" className={linkBase} style={{ color: C.maroon, textDecorationColor: C.gold }}>{pin} Directions</a>
      <a href={calendarUrl(`${e.name} · ${invite.bride.first} & ${invite.groom.first}`, e.start, [e.venue, e.address].filter(Boolean).join(', '))} target="_blank" rel="noreferrer" className={linkBase} style={{ color: C.green, textDecorationColor: C.gold }}>{cal} Save date</a>
    </div>
  )
}

/** Disc medallion on the gold line that spins in as each function scrolls into place */
function Medallion({ progress, still }: { progress: MotionValue<number>; still: boolean }) {
  const one = useMotionValue(1)
  const l = still ? one : progress
  const star = useTransform(l, [0, 0.6], [1, 0])
  const sc = useTransform(l, [0, 1], [0.3, 1])
  const rot = useTransform(l, [0, 1], [-270, 0])
  return (
    <div className="relative size-[10cqw]" aria-hidden>
      <motion.svg viewBox="-10 -10 20 20" className="absolute inset-[2.5cqw]" style={{ opacity: star }}><path d={STAR} fill={C.cream} stroke={C.gold} strokeWidth="1.2" /></motion.svg>
      <motion.div className="absolute inset-0" style={{ opacity: l, scale: sc, rotate: rot }}><img src={ART('kankotri2-disc.webp')} alt="" className="absolute inset-0 h-full w-full object-contain" /></motion.div>
    </div>
  )
}

function Row({ e, invite, i, still }: { e: InvEvent; invite: Invitation; i: number; still: boolean }) {
  const ref = useRef<HTMLLIElement>(null)
  const { scrollYProgress: u } = useInvScroll({ target: ref, offset: ['start 92%', 'center 55%'] })
  const lit = useTransform(u, [0.55, 1], [0, 1])
  const left = i % 2 === 0
  const artX = useTransform(u, [0, 0.8], [left ? '-18%' : '18%', '0%'])
  const textX = useTransform(u, [0.1, 0.9], [left ? '18%' : '-18%', '0%'])
  const fade = useTransform(u, [0, 0.7], [0, 1])
  const isWedding = e.start === invite.date
  const time = fmt.time(e.start)
  const art = ART(artFor(e.name))
  const [ratio] = RATIO[artFor(e.name)] ?? [1]
  const artEl = (
    <motion.div className="relative w-full" style={still ? undefined : { x: artX, opacity: fade }}>
      <div className="relative w-full" style={{ aspectRatio: ratio }}><img src={art} alt="" draggable={false} className="absolute inset-0 h-full w-full object-contain" /></div>
    </motion.div>
  )
  const text = (
    <motion.div className={`flex flex-col ${left ? 'items-start text-left' : 'items-end text-right'}`} style={still ? undefined : { x: textX, opacity: fade }}>
      <p className="inv-label text-[2.6cqw] font-semibold" style={{ color: C.green, ...ls(0.12) }}>{fmt.weekday(e.start)}, {fmt.day(e.start)} {fmt.month(e.start)} {fmt.year(e.start)}</p>
      <p className="kk-time inv-script mt-[1.5cqw] text-[5.2cqw] leading-tight" style={{ color: C.gold }}>{isWedding ? time : `${time} onwards`}</p>
      <h3 className="inv-script leading-[1.05]" style={{ color: C.maroon, fontSize: e.name.length > 10 ? '7.4cqw' : '9.4cqw' }}>{e.name}</h3>
      {e.note && <p className="inv-serif mt-[0.5cqw] text-[3.3cqw] leading-snug italic" style={{ color: C.brown }}>{e.note}</p>}
      <p className="inv-serif mt-[2cqw] text-[3.7cqw] leading-snug font-semibold" style={{ color: C.brown }}>{e.venue}</p>
      {e.address && <p className="inv-serif mt-[0.5cqw] text-[3.2cqw] leading-snug" style={{ color: C.brown, opacity: 0.8 }}>{e.address}</p>}
      {e.dress && <p className="inv-serif mt-[1.5cqw] text-[3.2cqw] italic" style={{ color: C.gold }}>Dress: {e.dress}</p>}
      <Actions e={e} invite={invite} align={left ? 'start' : 'end'} />
    </motion.div>
  )
  return (
    <li ref={ref} className="relative grid w-full grid-cols-[1fr_10cqw_1fr] items-center gap-x-[2.5cqw]">
      {left ? artEl : text}
      <div className="flex justify-center self-center"><Medallion progress={lit} still={still} /></div>
      {left ? text : artEl}
    </li>
  )
}

// Which painted function illustration belongs to which event (same matching rules as the original)
function artFor(name: string) {
  if (/mehndi|mehendi|henna/i.test(name)) return 'kankotri2-obj-mehndi-hands.webp'
  if (/haldi|pithi|peethi/i.test(name)) return 'kankotri2-obj-haldi.webp'
  if (/garba|dandiya|raas|sangeet/i.test(name)) return 'kankotri2-obj-garba.webp'
  if (/wedding|pher|vivah|lagna/i.test(name)) return 'kankotri2-obj-pheras.webp'
  return 'kankotri2-obj-reception.webp'
}
const RATIO: Record<string, [number]> = {
  'kankotri2-obj-mehndi-hands.webp': [0.825], 'kankotri2-obj-haldi.webp': [705 / 720], 'kankotri2-obj-garba.webp': [673 / 720],
  'kankotri2-obj-pheras.webp': [572 / 720], 'kankotri2-obj-reception.webp': [0.95],
}

export function WeddingTimeline({ invite }: { invite: Invitation }) {
  const reduced = !!useReducedMotion()
  const list = useRef<HTMLOListElement>(null)
  const { scrollYProgress: d } = useInvScroll({ target: list, offset: ['start 80%', 'end 60%'] })
  const s = invite.strings
  return (
    <Section className="pt-[10cqw] pb-[10cqw]" style={{ paddingInline: '11cqw' }}>
      <Reveal><Title kicker={s.eventsKicker}>{s.eventsTitle}</Title></Reveal>
      <div className="relative mt-[8cqw] w-full">
        <div className="absolute inset-y-0 left-1/2 w-[0.4cqw] -translate-x-1/2" style={{ background: 'rgba(168,129,47,.22)' }} aria-hidden />
        <motion.div className="absolute inset-y-0 left-1/2 w-[0.4cqw] -translate-x-1/2 origin-top" style={{ background: C.gold, scaleY: reduced ? 1 : d }} aria-hidden />
        {['top-0 -translate-y-1/2', 'bottom-0 translate-y-1/2'].map((p) => (
          <svg key={p} viewBox="-10 -10 20 20" className={`absolute left-1/2 size-[5cqw] -translate-x-1/2 ${p}`} aria-hidden><path d={STAR} fill={C.gold} /></svg>
        ))}
        <ol ref={list} className="relative flex flex-col gap-[16cqw] py-[6cqw]">
          {invite.events.map((e, i) => <Row key={e.name + i} e={e} invite={invite} i={i} still={reduced} />)}
        </ol>
      </div>
    </Section>
  )
}

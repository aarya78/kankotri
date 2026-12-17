import { motion } from 'framer-motion'
import type { CSSProperties, ReactNode } from 'react'

export const C = { maroon: '#6e1a2c', brown: '#3d2418', gold: '#a8812f', goldLight: '#f3d48b', green: '#1f5e46', cream: '#fbf4e6', ivory: '#fffaf0' }
export const ART = (f: string) => `/assets/illus/${f}`
export const EASE = [0.22, 1, 0.36, 1] as const
export const ls = (em: number): CSSProperties => ({ letterSpacing: `${em}em` })
export const SCREEN_H = 'var(--screen-h, 100dvh)'
// Palace frame geometry (fractions of the 864-unit-tall artboard)
export const T = { top: 371 / 864, bottom: 214 / 864, rail: 46 / 864 }
export const SIDE = '9.5cqw'

/** Full-bleed image (replacement for next/image `fill`) */
export function Img({ src, alt = '', className = 'object-cover', priority }: { src: string; alt?: string; className?: string; priority?: boolean }) {
  return <img src={src} alt={alt} draggable={false} loading={priority ? 'eager' : 'lazy'} decoding="async" className={`absolute inset-0 h-full w-full ${className}`} />
}

/** 9:16 artboard that always covers the viewport (hero stage) */
export function Stage({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`absolute top-1/2 left-1/2 aspect-[9/16] -translate-x-1/2 -translate-y-1/2 ${className}`} style={{ height: 'max(100%, calc(100cqw * 16 / 9))' }}>
      {children}
    </div>
  )
}

/** Gold row of pearls used between blocks (P) */
export function Divider({ n = 3, className = 'my-[4cqw]' }: { n?: number; className?: string }) {
  return (
    <div className={`mx-auto flex items-center justify-center gap-[1.6cqw] ${className}`} aria-hidden>
      <span className="h-[0.3cqw] w-[8cqw]" style={{ background: C.gold }} />
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className="flex items-center gap-[1.6cqw]">
          {i > 0 && <span className="size-[0.9cqw] rotate-45" style={{ background: C.maroon }} />}
          <span className="block size-[2.3cqw] rounded-full" style={{ background: 'radial-gradient(circle at 35% 35%, #fff, #dfe5ea 55%, #b9c3cb)', boxShadow: `0 0 0 0.45cqw ${C.gold}` }} />
        </span>
      ))}
      <span className="h-[0.3cqw] w-[8cqw]" style={{ background: C.gold }} />
    </div>
  )
}

/** Section heading: kicker + script title + divider (B) */
export function Title({ kicker, children, plain, list }: { kicker?: string; children: ReactNode; plain?: boolean; list?: boolean }) {
  return (
    <div className="text-center">
      {kicker && <p className="kk-kicker inv-label text-[2.6cqw] font-semibold" style={{ color: C.green, ...ls(0.28) }}>{kicker}</p>}
      <h2 className={`inv-script text-[11.5cqw] leading-tight ${list ? 'kk-list-title' : ''}`} style={{ color: C.maroon }}>{children}</h2>
      {!plain && <Divider n={3} className="mt-[1cqw]" />}
    </div>
  )
}

/** Section wrapper (G) */
export function Section({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return <section className={`relative flex w-full flex-col items-center text-center ${className}`} style={{ paddingInline: SIDE, ...style }}>{children}</section>
}

/** Fade-up on scroll-into-view (p.b) */
export function Reveal({ children, delay = 0, y = 28, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.9, delay, ease: EASE }}>
      {children}
    </motion.div>
  )
}

/** Silver-and-gold diya-disc icon with a rotating star (V) */
export const STAR = 'M0 -9 C1.2 -2.4 2.4 -1.2 9 0 C2.4 1.2 1.2 2.4 0 9 C-1.2 2.4 -2.4 1.2 -9 0 C-2.4 -1.2 -1.2 -2.4 0 -9 Z'

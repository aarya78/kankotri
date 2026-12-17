import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { motion, useReducedMotion, useTransform } from 'framer-motion'
import { ART, T } from './ui'
import { useInvScroll } from '../../hooks/useInvScroll'

// Peacock slots on the 864-high artboard, and where the flying (wings-up) sprite sits on them
const SLOT = { x: { l: 0, r: 624 / 864 }, y: 0.625, w: 240 / 864, h: 0.375 }
const FLY = { w: 1.8, ratio: 600 / 793, at: { l: { left: '-11%', top: '5.7%' }, r: { left: '-69%', top: '5.7%' } } as const }

/** Fixed overlay: the carved marble arch fades in while the two peacocks take flight as you scroll. */
export function MarbleArch() {
  const { scrollY } = useInvScroll()
  const reduced = !!useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const [{ w: m, h: x }, setSize] = useState({ w: 390, h: 800 })
  useEffect(() => {
    const el = root.current
    if (!el) return
    const f = () => setSize({ w: el.clientWidth, h: el.clientHeight })
    f()
    const ro = new ResizeObserver(f)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const u = 0.45 * x
  const archOp = useTransform(scrollY, [u * 0.03, u * 0.18], [0, 1])
  const opacity = useTransform(scrollY, [0, 2, u * 0.6, u * 0.76], [0, 1, 1, 0])
  const lift = useTransform(scrollY, [u * 0.08, u * 0.75], [0, -(0.95 * x)], { ease: (e: number) => e * e * (3 - 2 * e) })
  const scale = useTransform(scrollY, [u * 0.08, u * 0.6], [1, 1.12])
  const perched = useTransform(scrollY, [u * 0.12, u * 0.24], [1, 0])
  const flying = useTransform(scrollY, [u * 0.1, u * 0.22], [0, 1])
  const sx = useTransform(scrollY, [u * 0.1, u * 0.3], [0.3, 1])
  const sy = useTransform(scrollY, [u * 0.1, u * 0.3], [0.8, 1])

  const w = Math.max(x, (16 * m) / 9)
  const p = (9 * w) / 16
  const band = (file: string, style: CSSProperties, fit = 'object-cover') => (
    <div className="absolute inset-x-0" style={style}>
      <img src={ART(file)} alt="" draggable={false} className={`absolute inset-0 h-full w-full ${fit}`} />
    </div>
  )
  return (
    <div ref={root} className="absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div className="absolute inset-0" style={{ opacity: archOp }}>
        {band('kankotri2-arch-top.webp', { top: 0, height: `${100 * T.top}cqw` })}
        {band('kankotri2-arch-mid.webp', { top: `calc(${100 * T.top}cqw - 1px)`, bottom: `calc(${100 * T.bottom}cqw - 1px)` }, 'object-fill')}
        {band('kankotri2-arch-bottom.webp', { bottom: 0, height: `${100 * T.bottom}cqw` })}
      </motion.div>
      {!reduced && (['l', 'r'] as const).map((side) => (
        <motion.div key={side} className="kk-peacock absolute" style={{ left: (m - p) / 2 + SLOT.x[side] * p, top: (x - w) / 2 + SLOT.y * w, width: SLOT.w * p, height: SLOT.h * w, y: lift, scale, opacity, transformOrigin: '50% 30%' }}>
          <motion.div className="absolute inset-0" style={{ opacity: perched }}>
            <img src={ART(`kankotri2-peacock-${side}.webp`)} alt="" draggable={false} className="absolute inset-0 h-full w-full object-contain" />
          </motion.div>
          <motion.div className="absolute" style={{ ...FLY.at[side], width: `${100 * FLY.w}%`, aspectRatio: FLY.ratio, opacity: flying, scaleX: sx, scaleY: sy, transformOrigin: '50% 17%' }}>
            <motion.div className="absolute inset-0" style={{ transformOrigin: '50% 17%' }} animate={{ scaleX: [1, 0.84, 1] }} transition={{ duration: 0.55, repeat: Infinity, ease: 'easeInOut' }}>
              <img src={ART('kankotri2-peacock-up.webp')} alt="" draggable={false} className="absolute inset-0 h-full w-full object-contain" />
            </motion.div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}

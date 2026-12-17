import { useContext } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ART, C, Divider, Img, Reveal, SCREEN_H, Section, ls } from './ui'
import { OpenedContext } from '../../hooks/useInvScroll'
import type { Invitation } from '../../data/invitation'

export function GaneshaBlessing({ invite }: { invite: Invitation }) {
  useContext(OpenedContext)
  const reduced = !!useReducedMotion()
  const sub = (t: string) => <p className="inv-serif mt-[1cqw] text-[3.9cqw] leading-snug italic" style={{ color: C.brown }}>{t}</p>
  const family = (p: Invitation['bride'], i: number) => (
    <Reveal delay={0.1 + 0.12 * i} className="flex flex-col items-center">
      <p data-fit-group="families" className="inv-script text-[11.5cqw] leading-tight" style={{ color: C.maroon }}>{p.full}</p>
      {sub(p.parents)}
    </Reveal>
  )
  return (
    <Section className="pt-[14cqw] pb-[8cqw]" style={reduced ? undefined : { marginTop: `calc(${SCREEN_H} * -1.08)` }}>
      <Reveal className="flex flex-col items-center">
        <div className="relative mb-[3cqw] aspect-[360/505] w-[30cqw]"><Img src={ART('kankotri2-ganesha.webp')} alt="Lord Ganesha in a marble niche" className="object-contain" /></div>
        <p className="inv-label text-[2.8cqw] leading-relaxed font-semibold whitespace-pre-line" style={{ color: C.green, ...ls(0.26) }}>{invite.invocation}</p>
        <p className="inv-serif mt-[1.5cqw] text-[3.7cqw] leading-snug italic" style={{ color: C.brown }}>{invite.invocationMeaning}</p>
        <Divider n={1} className="my-[3.5cqw]" />
        <p className="inv-label text-[3cqw] leading-relaxed font-semibold" style={{ color: C.maroon, ...ls(0.2) }}>{invite.hosts}</p>
        <p className="kk-message inv-serif mt-[2cqw] text-[4.3cqw] leading-snug" style={{ color: C.brown }}>{invite.message}</p>
      </Reveal>
      <div className="mt-[6cqw] flex w-full flex-col items-center">
        {family(invite.bride, 0)}
        <div className="my-[3cqw] flex items-center gap-[2cqw]" aria-hidden>
          <span className="h-[0.3cqw] w-[12cqw]" style={{ background: `linear-gradient(90deg, transparent, ${C.gold})` }} />
          <span className="kk-joiner inv-serif text-[7cqw] leading-none italic" style={{ color: C.gold }}>&amp;</span>
          <span className="h-[0.3cqw] w-[12cqw]" style={{ background: `linear-gradient(90deg, ${C.gold}, transparent)` }} />
        </div>
        {family(invite.groom, 1)}
      </div>
    </Section>
  )
}

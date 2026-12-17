import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { C, Divider, Reveal, Section, Title, ls } from './ui'
import { useCountdown } from '../../hooks/useCountdown'
import { fmt } from '../../lib/format'
import type { Invitation } from '../../data/invitation'

/** Jharokha window: gold finial, arched ivory panel, gold sill */
function Jharokha({ children }: { children: ReactNode }) {
  const r = '50% 50% 0.8cqw 0.8cqw / 34% 34% 0.8cqw 0.8cqw'
  return (
    <div className="relative flex w-[16.5cqw] flex-col items-center">
      <span className="mb-[-0.3cqw] block h-[1.8cqw] w-[6cqw]" style={{ background: C.gold, clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' }} aria-hidden />
      <div className="w-full p-[0.4cqw]" style={{ background: C.gold, borderRadius: r }}>
        <div className="flex flex-col items-center px-[1cqw] pt-[4cqw] pb-[2.4cqw]" style={{ background: C.ivory, borderRadius: r, boxShadow: `inset 0 0 0 0.35cqw ${C.cream}, inset 0 0 0 0.6cqw ${C.goldLight}` }}>{children}</div>
      </div>
      <span className="mt-[0.5cqw] block h-[1cqw] w-[110%] rounded-[0.4cqw]" style={{ background: C.gold }} aria-hidden />
    </div>
  )
}

export function Countdown({ invite }: { invite: Invitation }) {
  const { ms, parts } = useCountdown(invite.date)
  const s = invite.strings
  const units = ['Days', 'Hours', 'Minutes', 'Seconds']
  return (
    <Section className="pt-[10cqw] pb-[10cqw]">
      <Reveal><Title kicker={s.countdownKicker} plain>{s.countdownTitle}</Title></Reveal>
      {ms === 0 ? (
        <p className="kk-line inv-script mt-[6cqw] text-[11cqw]" style={{ color: C.maroon }}>Just married!</p>
      ) : (
        <Reveal delay={0.1} className="mt-[6cqw] flex w-full justify-center gap-[1.6cqw]">
          {units.map((u, i) => (
            <Jharokha key={u}>
              <motion.span key={parts[i] ?? 'x'} initial={{ opacity: 0.35 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="inv-label text-[6.6cqw] leading-none font-semibold tabular-nums" style={{ color: C.maroon, letterSpacing: 0 }}>
                {parts[i] === null ? '··' : String(parts[i]).padStart(2, '0')}
              </motion.span>
              <span className="inv-label mt-[1.4cqw] text-[1.8cqw] font-semibold" style={{ color: C.gold, ...ls(0.14) }}>{u}</span>
            </Jharokha>
          ))}
        </Reveal>
      )}
      <Divider n={3} className="my-[5cqw]" />
      <p className="inv-label text-[2.8cqw] font-semibold" style={{ color: C.maroon, ...ls(0.18) }}>
        {fmt.weekday(invite.date)}, {fmt.day(invite.date)} {fmt.month(invite.date)} {fmt.year(invite.date)} · {invite.city}
      </p>
    </Section>
  )
}

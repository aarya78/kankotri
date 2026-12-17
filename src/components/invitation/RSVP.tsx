import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Reveal, Title } from './ui'
import { fmt } from '../../lib/format'
import type { Invitation } from '../../data/invitation'

const chip = 'rounded-full border border-[#a8812f]/70 bg-[#fffdf7] transition'
const chipOn = 'rounded-full border border-transparent font-semibold text-[#fbf6ea] transition [background:var(--inv-accent)]'
const input = 'w-full rounded-[2cqw] border border-[#a8812f]/60 bg-[#fffdf7] px-[4cqw] py-[3cqw] text-[3.8cqw] outline-none placeholder:opacity-50 focus:border-[#6e1a2c]'
const WA = <svg viewBox="0 0 24 24" className="size-[1.2em]" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" /></svg>
const Tick = () => <svg viewBox="0 0 16 16" className="size-[1.1em] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 8.5l3.2 3L13 4.5" /></svg>

function Stepper({ value, set, min, max, label }: { value: number; set: (n: number) => void; min: number; max: number; label: string }) {
  return (
    <div className="flex items-center gap-[3cqw]">
      <button type="button" aria-label={`Fewer ${label}`} onClick={() => set(Math.max(min, value - 1))} className={`${chip} size-[9cqw] text-[5cqw] leading-none`}>−</button>
      <span className="inv-serif w-[6cqw] text-center text-[6cqw] tabular-nums">{value}</span>
      <button type="button" aria-label={`More ${label}`} onClick={() => set(Math.min(max, value + 1))} className={`${chip} size-[9cqw] text-[5cqw] leading-none`}>+</button>
    </div>
  )
}

export function RSVP({ invite }: { invite: Invitation }) {
  const [coming, setComing] = useState<'yes' | 'no'>('yes')
  const [name, setName] = useState('')
  const [guests, setGuests] = useState(2)
  const [picked, setPicked] = useState<string[]>([])
  const [note, setNote] = useState('')
  const [pickErr, setPickErr] = useState(false)
  const [status, setStatus] = useState<string | null>(null)
  const names = invite.events.map((e) => e.name)
  const s = invite.strings
  const a = invite.bride.first, b = invite.groom.first

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!name.trim()) return setStatus('Please enter your name.')
    if (coming === 'yes' && names.length > 1 && !picked.length) return setPickErr(true)
    const lines = coming === 'yes'
      ? [`Namaste! RSVP for ${a} & ${b}'s wedding 🌸`, `Name: ${name.trim()}`, `Guests: ${guests}`, `Attending: ${names.filter((n) => picked.includes(n)).join(', ') || '—'}`]
      : [`Namaste! RSVP for ${a} & ${b}'s wedding`, `Name: ${name.trim()}`, `Sadly we can't make it, but sending all our love 🙏`]
    if (note.trim()) lines.push(`Note: ${note.trim()}`)
    if (!invite.rsvp.phone) return setStatus('RSVP is not connected yet: the host needs to set the WhatsApp number (VITE_RSVP_PHONE).')
    setStatus(null)
    window.open(`https://wa.me/${invite.rsvp.phone}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener')
  }

  return (
    <section id="rsvp" className="relative px-[var(--kk-side)] py-[10cqw]">
      <Reveal>
        <Title kicker={s.rsvpKicker}>{s.rsvpTitle}</Title>
        <p className="mt-3 text-center text-[3.6cqw] opacity-80">Kindly reply by {fmt.dayMonthYear(invite.rsvp.by)}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <form onSubmit={submit} noValidate className="relative mt-8 space-y-[5cqw] rounded-[2cqw] border border-[#a8812f] bg-[#fffaf0] p-[6cqw]">
          <div className="grid grid-cols-2 gap-[2.5cqw]">
            {(['yes', 'no'] as const).map((v) => (
              <button key={v} type="button" onClick={() => setComing(v)} aria-pressed={coming === v} className={`${coming === v ? chipOn : chip} py-[3cqw] text-[3.6cqw]`}>{v === 'yes' ? 'Joyfully accept' : 'Regretfully decline'}</button>
            ))}
          </div>
          <label className="block">
            <span className="inv-label text-[2.5cqw] opacity-70">Your name</span>
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sharma family" className={`${input} mt-2`} />
          </label>
          {coming === 'yes' && (
            <>
              <div className="flex items-center justify-between">
                <span className="inv-label text-[2.5cqw] opacity-70">Number of guests</span>
                <Stepper value={guests} set={setGuests} min={1} max={12} label="guests" />
              </div>
              <div>
                <span className="inv-label text-[2.5cqw] opacity-70">Celebrating with us at</span>
                <p className="mt-1 text-[3cqw] opacity-80">Tap each function you'll attend</p>
                <div className="mt-2 flex flex-wrap gap-[2cqw]">
                  {names.map((n) => {
                    const on = picked.includes(n)
                    return (
                      <button key={n} type="button" aria-pressed={on} onClick={() => { setPickErr(false); setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n])) }} className={`${on ? chipOn : chip} inline-flex items-center gap-[1.5cqw] px-[3.5cqw] py-[1.8cqw] text-[3.2cqw]`}>{on && <Tick />}{n}</button>
                    )
                  })}
                </div>
                {pickErr && <p role="alert" className="mt-2 text-[3.2cqw] font-medium text-[#c0392b]">Tap the functions you'll attend, then send.</p>}
              </div>
            </>
          )}
          <label className="block">
            <span className="inv-label text-[2.5cqw] opacity-70">A note for the couple</span>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="Optional" className={`${input} mt-2 resize-none`} />
          </label>
          <button type="submit" className="inline-flex w-full items-center justify-center gap-[1.5cqw] rounded-full px-[4.5cqw] py-[3.6cqw] text-[3.8cqw] font-semibold text-[#fbf6ea] transition active:scale-95 [background:var(--inv-accent)]">{WA} Send RSVP on WhatsApp</button>
          <AnimatePresence>
            {status && <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status" className="rounded-[3cqw] bg-black/5 px-[4cqw] py-[3cqw] text-center text-[3.4cqw] leading-snug">{status}</motion.p>}
          </AnimatePresence>
        </form>
      </Reveal>
    </section>
  )
}

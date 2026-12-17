import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { invitation as invite } from '../../data/invitation'
import { OpenedContext, ScrollRootContext } from '../../hooks/useInvScroll'
import { useMusic } from '../../hooks/useMusic'
import { useFitLines } from '../../hooks/useFitLines'
import { OpeningScene } from './OpeningScene'
import { MarbleArch } from './MarbleArch'
import { GaneshaBlessing } from './GaneshaBlessing'
import { DateWheel } from './DateWheel'
import { Countdown } from './Countdown'
import { WeddingTimeline } from './WeddingTimeline'
import { PhotoAlbum } from './PhotoAlbum'
import { RSVP } from './RSVP'
import { ClosingScene } from './ClosingScene'
import { MusicPlayer } from './MusicPlayer'
import { Divider } from './ui'

const PILL = 'pointer-events-auto flex items-center gap-2 whitespace-nowrap rounded-full bg-[rgba(24,14,10,.74)] px-5 py-3 text-[clamp(14px,3.9cqw,17px)] font-semibold tracking-[0.01em] text-white shadow-[0_6px_24px_rgba(0,0,0,.35)] ring-1 ring-white/25 backdrop-blur-md'
const OPENING_MS = 5200

export function Invitation() {
  const root = useRef<HTMLDivElement>(null)
  const [opened, setOpened] = useState(false)
  const [ready, setReady] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reduced = !!useReducedMotion()
  const music = useMusic(invite.music)
  useFitLines(root)

  // Page is locked on the night scene until the diyas are lit; then it scrolls normally.
  useEffect(() => {
    document.documentElement.style.overflow = opened ? '' : 'hidden'
    if (!opened) return
    const t = window.setTimeout(() => setReady(true), OPENING_MS)
    return () => clearTimeout(t)
  }, [opened])
  useEffect(() => {
    const el = root.current
    if (!el || scrolled) return
    const f = () => el.scrollTop > 80 && setScrolled(true)
    el.addEventListener('scroll', f, { passive: true })
    return () => el.removeEventListener('scroll', f)
  }, [scrolled])

  const open = () => { setOpened(true); music.play() }
  const showHint = ready && !scrolled

  return (
    <ScrollRootContext.Provider value={root}>
      <OpenedContext.Provider value={opened}>
        <div ref={root} className={`inv-kankotri fixed inset-0 overflow-x-hidden overscroll-y-none ${opened ? 'overflow-y-auto' : 'overflow-y-hidden'}`}>
          <main className="@container relative mx-auto w-full max-w-[480px] overflow-x-clip shadow-[0_0_80px_rgba(0,0,0,.25)]">
            <div className="pointer-events-none absolute inset-0" style={{ backgroundColor: '#fbf4e6' }} />
            <div className="relative">
              <OpeningScene invite={invite} />
              <GaneshaBlessing invite={invite} />
              <Divider className="my-[6cqw]" />
              <DateWheel invite={invite} />
              <Countdown invite={invite} />
              <WeddingTimeline invite={invite} />
              <PhotoAlbum invite={invite} />
              <RSVP invite={invite} />
              <ClosingScene invite={invite} />
            </div>
          </main>
        </div>

        {opened && (
          <div className="pointer-events-none fixed inset-0 z-30 flex justify-center">
            <div className="@container relative h-full w-full max-w-[480px] overflow-x-clip"><MarbleArch /></div>
          </div>
        )}

        {opened && (
          <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center">
            <div className="@container relative w-full max-w-[480px]">
              <motion.button type="button" aria-hidden={!showHint} tabIndex={showHint ? 0 : -1}
                onClick={() => root.current?.scrollBy({ top: root.current.clientHeight * 0.32, behavior: 'smooth' })}
                className={`${PILL} absolute bottom-[calc(env(safe-area-inset-bottom)+18px)] left-1/2 -translate-x-1/2 ${showHint ? '' : 'pointer-events-none'}`}
                initial={{ opacity: 0 }} animate={showHint ? { opacity: 1, y: reduced ? 0 : [0, -7, 0] } : { opacity: 0, y: 0 }}
                transition={showHint ? { opacity: { duration: 0.5, delay: 0.4 }, y: { delay: 0.9, duration: 1.6, repeat: Infinity, ease: 'easeInOut' } } : { duration: 0.3 }}>
                {invite.strings.scrollToWalkIn}
                <motion.svg viewBox="0 0 24 24" className="size-[1.2em]" fill="none" stroke="currentColor" strokeWidth={2.4} animate={{ y: [0, 4, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }} aria-hidden><path d="M6 9l6 6 6-6" /></motion.svg>
              </motion.button>
              <MusicPlayer playing={music.playing} onToggle={music.toggle} />
            </div>
          </div>
        )}

        {!ready && (
          <div className={`fixed inset-0 z-50 flex justify-center ${opened ? 'pointer-events-none' : ''}`}>
            <div className="@container relative h-full w-full max-w-[480px]">
              {!opened && <button type="button" onClick={open} aria-label="Open the invitation" className="absolute inset-0 cursor-pointer" />}
              <div className="pointer-events-none absolute inset-x-0 bottom-[max(7%,calc(env(safe-area-inset-bottom)+20px))] z-20 flex justify-center px-4">
                <motion.button type="button" onClick={open} className={PILL} initial={{ opacity: 0, y: 12 }}
                  animate={opened ? { opacity: 0, y: 12 } : { opacity: 1, y: [0, -4, 0] }}
                  transition={opened ? { duration: 0.25 } : { opacity: { delay: 0.8, duration: 0.5 }, y: { delay: 1.2, duration: 1.8, repeat: Infinity, ease: 'easeInOut' } }}>
                  <motion.span aria-hidden className="text-[1.15em] leading-none" animate={{ scale: [1, 0.82, 1] }} transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}>👆</motion.span>
                  {invite.strings.tapDiyas}
                </motion.button>
              </div>
            </div>
          </div>
        )}
      </OpenedContext.Provider>
    </ScrollRootContext.Provider>
  )
}

import { motion } from 'framer-motion'

export function MusicPlayer({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <button onClick={onToggle} aria-label={playing ? 'Pause music' : 'Play music'} className="pointer-events-auto absolute right-4 bottom-4 grid size-11 place-items-center rounded-full border border-[#a8812f] bg-[#fffaf0] text-[#6e1a2c] shadow-lg backdrop-blur">
      {playing ? (
        <span className="flex h-4 items-end gap-[2px]">
          {[0, 1, 2, 3].map((i) => <motion.span key={i} className="w-[3px] rounded-full bg-current" animate={{ height: ['30%', '100%', '45%', '80%', '30%'] }} transition={{ duration: 1.1 + 0.15 * i, repeat: Infinity, ease: 'easeInOut' }} />)}
        </span>
      ) : (
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden><path d="M9 18V6l11-2v12" stroke="currentColor" strokeWidth="2" fill="none" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></svg>
      )}
    </button>
  )
}

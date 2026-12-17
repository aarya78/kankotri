import { ART, C, Divider, Img, Reveal, Section, SIDE, T, ls } from './ui'
import type { Invitation } from '../../data/invitation'

export function ClosingScene({ invite }: { invite: Invitation }) {
  return (
    <>
      <Section className="pt-[8cqw]">
        <Reveal className="flex flex-col items-center">
          <p className="inv-serif text-[4.3cqw] leading-snug italic" style={{ color: C.brown }}>{invite.closing}</p>
          <p className="inv-script mt-[2cqw] text-[12cqw] leading-tight" style={{ color: C.maroon }}>
            <span className="block">{invite.bride.first}</span>
            <span className="kk-joiner-closing block text-[8cqw] leading-[1.2]">&amp;</span>
            <span className="block">{invite.groom.first}</span>
          </p>
          <p className="inv-label mt-[1cqw] text-[3cqw] font-semibold" style={{ color: C.green, ...ls(0.14) }}>{invite.hashtag}</p>
          <Divider n={3} className="mt-[5cqw]" />
        </Reveal>
        {invite.strings.craftedBy && <p className="inv-label mt-[6cqw] inline-block text-[2.2cqw] font-semibold" style={{ color: C.brown, ...ls(0.22) }}>{invite.strings.craftedBy}</p>}
        <div className="relative mt-[4cqw] aspect-[672/500] w-[100cqw]" style={{ marginInline: `calc(-1 * ${SIDE})`, maskImage: 'linear-gradient(to bottom, transparent 0%, #000 30%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 30%)' }}>
          <Img src={ART('kankotri2-garden-end2.jpg')} alt="The palace and its garden, with the fountain and the royal elephant" />
        </div>
        <div aria-hidden style={{ height: `${(T.bottom - T.rail) * 100 - 2}cqw` }} />
      </Section>
    </>
  )
}

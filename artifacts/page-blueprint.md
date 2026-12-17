# Kankotri — design reference (measured from the original source & computed styles)

Layout model: one `position:fixed` scroll container (`.inv-kankotri`), centred column `max-width:480px`,
CSS container (`@container`) so all sizes are **`cqw` of the column width**. A fixed overlay (arch + peacocks) sits above (z-30).
Page order: Hero (sticky, 1.45× viewport) → Ganesha blessing (pulled up −1.08×vh) → divider → Date wheel → Countdown → Timeline (5 events) → Album → RSVP → Closing.

## Colours
maroon `#6e1a2c` · brown text `#3d2418` · gold `#a8812f` · light gold `#f3d48b` · green `#1f5e46` · cream bg `#fbf4e6` · ivory card `#fffaf0` · hero date `#5a1726` · night `#070b22` · sky `#8fc0ea→#dcebf3`.

## Type
| Role | Family | Size (cqw) |
|---|---|---|
| Hero names | Great Vibes | 13 (≥8 chars 11.5, ≥11 10); "&" Cormorant italic 8 |
| Section titles | Great Vibes | 11.5, lh 1.25 (leading-tight) |
| Event name | Great Vibes | 9.4 (7.4 if >10 chars) |
| Labels / kickers | Cinzel 600, uppercase | 2.6–3, tracking .12–.28em |
| Body / venue | Cormorant Garamond 400–600, italic notes | 3.2–4.3 |
| Date wheel day | Cinzel 600 | 15 |
| Countdown digits | Cinzel 600 | 6.6 (unit label 1.8) |
| RSVP form | Geist | 3.2–3.8 |
A fit-text pass shrinks any script line wider than its column to 96 % (ported to `useFitLines.ts`).

## Shapes
Jharokha: `50% 50% .8cqw .8cqw / 34% 34% .8cqw .8cqw`, 16.5cqw wide, gold finial 6×1.8cqw, sill 110 % × 1cqw.
Cards: `rounded-[2cqw]`, 1px `#a8812f`. Wheel: 60cqw, ring `0 0 0 .6cqw gold, 1.3cqw cream, 1.6cqw light-gold`.
Photo frames: `62cqw` wide, 2.4cqw white mat, rotate ±1.5–3°, shadow `0 3cqw 8cqw -3cqw rgba(40,20,10,.45)`.
Arch artboard: 864 units tall; top 371, bottom 214, rail 46 (fractions used as cqw·100).

## Motion (trigger → values)
| Animation | Trigger | Timing |
|---|---|---|
| Master opening timeline `g` | tap diya pill | 0→7.2 s linear |
| Lamps radial reveal | g | 0.25→1.9 s, mask 0→140 %, flicker 2.6 s step-end loop |
| Diyas light one by one | g | start 0.15+0.13·i s, fade 0.25 s; flame 0.9 s alternate; bob 3.4 s |
| Night→day | g | night sky 1.8–3.6 s, night art 2.1–4.8 s, sunrise gradient 1.8→5.8 s |
| Sun | g | rises 56 %→39.5 % over 1.9→5.6 s, rays rotate 60 s |
| Names gold→maroon | g | 2.4–3.5 s; shimmer sweep 2.4 s once after 7.2 s |
| Birds | g | cross 12→98 % over 2.6→7.2 s, flap 0.5 s |
| Marigold petals | g | start 3.6 s, 7–12 s fall each |
| Hero fade / names lift | scroll | names 0→12 % of hero, hero 3→18 % |
| Arch fade-in | scroll Y | 3→18 % of 0.45·vh |
| Peacock flight | scroll Y | lift −0.95·vh, smoothstep, 8→75 % of 0.45·vh; wings-up sprite 10→22 %; wing flap 0.55 s |
| Blessing/section reveals | in-view once | 0.9 s, y 28, ease `[.22,1,.36,1]` |
| Wheel | drag / key / link | one full turn (360°) reveals; fling 1.6 s `[.16,1,.3,1]`; 8 petals fly out 1.1 s; confetti 2.2–3.7 s |
| Timeline | scroll | line scaleY with list; row art/text slide ±18 %; medallion 0.55→1 rotates −270°→0 |
| Countdown | 1 s tick | digits fade 0.35→1 in 0.6 s |
| Scroll hint pill | 5.2 s after open | bobs 1.6 s; hides after 80 px scroll |

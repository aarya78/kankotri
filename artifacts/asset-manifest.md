# Asset manifest

Source: `https://aavjoo.in` (public static paths, fetched without authentication). All art is **Aavjoo's artwork**; no
licence was found. They are kept for the project owner's local build; **confirm you have the right to reuse them before publishing**.

| File (public/assets/…) | Original URL | Type | Px | Used for | Motion |
|---|---|---|---|---|---|
| illus/kankotri2-day.webp | /art/illus/kankotri2-day.webp | WebP | 864×1536 (9:16) | Hero scene: palace garden, arch, toran, peacocks (day) | static, under the night layers |
| illus/kankotri2-night.webp | …-night.webp | WebP | 864×1536 | Night version, cross-fades to day (2.1–4.8 s) | opacity |
| illus/kankotri2-lamps.webp | …-lamps.webp | WebP | 864×1536 | Lit windows/lamps, screen-blended, radial reveal 0.25–1.9 s | opacity + mask + flicker |
| illus/kankotri2-arch-top/mid/bottom.webp | …-arch-*.webp | WebP | 864×371 / 864×951 / 864×214 | Fixed marble arch frame (top, stretched middle, railing) | fades in on scroll |
| illus/kankotri2-peacock-l/r.webp | …-peacock-l/r.webp | WebP | 240×576 | Perched peacocks on railing | lift + scale on scroll |
| illus/kankotri2-peacock-up.webp | …-peacock-up.webp | WebP | 600×793 | Wings-up peacock (flight), flaps 0.55 s loop | scroll-linked |
| illus/kankotri2-ganesha.webp | …-ganesha.webp | WebP | 360×648 | Ganesha in marble niche | reveal |
| illus/kankotri2-disc.webp | …-disc.webp | WebP | 640×639 | Inlaid marble wheel + timeline medallion | rotates / splits into 8 petals |
| illus/kankotri2-obj-mehndi-hands / haldi / garba / pheras / reception.webp | …-obj-*.webp | WebP | 594×720 / 705×720 / 673×720 / 572×720 / 684×720 | Function illustrations | slide-in on scroll |
| illus/kankotri2-garden-end2.jpg | …-garden-end2.jpg | JPEG | 672×500 | Closing palace, fountain, elephant (fades up with gradient mask) | static |
| moments/m1–m4.jpg | /art/moments/m1–m4.jpg | JPEG | ~4:5 | Photo album (demo photos) | snap carousel + lightbox |
| audio/madhanya.m4a | /music/madhanya.m4a | AAC | 934 KB | Background music (starts on diya tap) | — |

## Fonts (all open-licence Google Fonts, same families the original loads)
Great Vibes 400 (script, names/headings) · Cormorant Garamond 400/500/600 + italics (serif body) · Cinzel 400/600 (small-caps labels) · Geist variable (RSVP form / body UI).
Installed via `@fontsource*` packages instead of the site's hashed files.

## Not reproduced / unavailable
- **Hindi and Gujarati variants** (`lang=hi/gu`): English only.
- **Haveli/other templates, `fn-*.jpg` card art, `matachowki` / `grahshanti` arch art**: not used by this invitation.
- **Aavjoo credit line** ("Crafted with love by Aavjoo"): left out by default (set `strings.craftedBy` to show it).
- **RSVP recipient**: the demo sends to Aavjoo's own WhatsApp number. Not copied; set `VITE_RSVP_PHONE`.
- **Server-side RSVP tracking** (`recordRsvp`) and wish wall: private backend, not reproducible.
- **Original photo-wall / contacts / story sections**: not present on this invitation.

// Usage: node scripts/capture.mjs <ref|local> [width height]
import { chromium } from 'playwright'
import fs from 'node:fs'
const mode = process.argv[2] ?? 'local'
const W = +(process.argv[3] ?? 390), H = +(process.argv[4] ?? 844)
const url = mode === 'ref' ? 'https://aavjoo.in/i/tanvi-weds-rohan' : 'http://127.0.0.1:5173/'
const out = mode === 'ref' ? 'artifacts/reference' : 'artifacts/rebuild'
const tag = `${W}x${H}`
const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: W < 800, isMobile: W < 800, reducedMotion: 'no-preference' })
const p = await ctx.newPage()
const errs = []
p.on('console', (m) => m.type() === 'error' && errs.push(m.text()))
p.on('requestfailed', (r) => errs.push('FAILED ' + r.url()))
await p.goto(url, { waitUntil: 'networkidle' })
await p.waitForTimeout(1500)
await p.screenshot({ path: `${out}/${tag}-00-night.png` })
await p.mouse.click(W / 2, H / 2)
for (const t of [1, 2, 3, 4, 6, 8]) { await p.waitForTimeout(t === 1 ? 1000 : (t - [1,2,3,4,6,8][[1,2,3,4,6,8].indexOf(t)-1]) * 1000); await p.screenshot({ path: `${out}/${tag}-01-open-${t}s.png` }) }
const info = await p.evaluate(() => { const r = document.querySelector('.inv-kankotri'); return { sh: r.scrollHeight, ch: r.clientHeight, ow: document.documentElement.scrollWidth } })
console.log(mode, tag, JSON.stringify(info))
let i = 0
for (let y = 0; y < info.sh - info.ch + 1; y += Math.round(H * 0.8)) {
  await p.evaluate((y) => (document.querySelector('.inv-kankotri').scrollTop = y), y)
  await p.waitForTimeout(900)
  await p.screenshot({ path: `${out}/${tag}-02-scroll-${String(i++).padStart(2, '0')}-${y}.png` })
}
fs.writeFileSync(`${out}/${tag}-errors.txt`, errs.join('\n'))
console.log('errors:', errs.length, errs.slice(0, 5))
await b.close()

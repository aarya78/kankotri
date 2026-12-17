// Usage: node scripts/compare.mjs 390x844  → artifacts/diff/<name>.png (reference | rebuild | diff) + mismatch %
import fs from 'node:fs'
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'
const tag = process.argv[2] ?? '390x844'
const files = fs.readdirSync('artifacts/reference').filter((f) => f.startsWith(tag) && f.endsWith('.png'))
for (const f of files) {
  if (!fs.existsSync(`artifacts/rebuild/${f}`)) continue
  const a = PNG.sync.read(fs.readFileSync(`artifacts/reference/${f}`))
  const b = PNG.sync.read(fs.readFileSync(`artifacts/rebuild/${f}`))
  const { width: w, height: h } = a
  if (b.width !== w || b.height !== h) { console.log(f, 'size mismatch'); continue }
  const d = new PNG({ width: w, height: h })
  const n = pixelmatch(a.data, b.data, d.data, w, h, { threshold: 0.15 })
  const out = new PNG({ width: w * 3 + 20, height: h })
  PNG.bitblt(a, out, 0, 0, w, h, 0, 0); PNG.bitblt(b, out, 0, 0, w, h, w + 10, 0); PNG.bitblt(d, out, 0, 0, w, h, 2 * w + 20, 0)
  fs.writeFileSync(`artifacts/diff/${f}`, PNG.sync.write(out))
  console.log(f.padEnd(40), ((100 * n) / (w * h)).toFixed(1) + '% differ')
}

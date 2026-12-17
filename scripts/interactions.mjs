import { chromium } from 'playwright'
const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
const p = await ctx.newPage()
const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()))
await p.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
const ok = (n, v) => console.log(v ? 'PASS' : 'FAIL', n)
await p.mouse.click(195, 400); await p.waitForTimeout(6000)
const root = '.inv-kankotri'
const scrollTo = (sel) => p.evaluate((s) => { document.querySelector(s).scrollIntoView({ block: 'center' }) }, sel)
// countdown ticks
await p.locator('text=Seconds').first().scrollIntoViewIfNeeded()
const t1 = await p.locator('span.tabular-nums').nth(3).textContent(); await p.waitForTimeout(2100)
const t2 = await p.locator('span.tabular-nums').nth(3).textContent(); ok(`countdown ticks (${t1} -> ${t2})`, t1 !== t2)
// wheel: tap-instead reveal
await p.getByText('Tap here to reveal instead').click(); await p.waitForTimeout(1500)
ok('date revealed (7:30 pm shown)', await p.getByText('7:30 pm').first().isVisible())
// wheel: spin by drag on a fresh load
await p.reload({ waitUntil: 'networkidle' }); await p.mouse.click(195, 400); await p.waitForTimeout(500)
await p.getByRole('button', { name: 'Spin to reveal the date' }).scrollIntoViewIfNeeded()
const bb = await p.getByRole('button', { name: 'Spin to reveal the date' }).boundingBox()
const cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2, r = bb.width / 3
await p.mouse.move(cx + r, cy); await p.mouse.down()
for (let a = 0; a <= 400; a += 8) { await p.mouse.move(cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)) }
await p.mouse.up(); await p.waitForTimeout(2500)
ok('date revealed by spinning', await p.getByText('7:30 pm').first().isVisible())
// RSVP validation
await p.getByRole('button', { name: 'Send RSVP on WhatsApp' }).scrollIntoViewIfNeeded()
await p.getByRole('button', { name: 'Send RSVP on WhatsApp' }).click()
ok('empty name rejected', await p.getByText('Please enter your name.').isVisible())
await p.getByPlaceholder('e.g. Sharma family').fill('Sharma family')
await p.getByRole('button', { name: 'Send RSVP on WhatsApp' }).click()
ok('function pick required', await p.getByRole('alert').isVisible())
await p.getByRole('button', { name: 'Wedding' }).click()
const [popup] = await Promise.all([ctx.waitForEvent('page', { timeout: 2500 }).catch(() => null), p.getByRole('button', { name: 'Send RSVP on WhatsApp' }).click()])
ok('no phone configured -> clear notice, no wrong recipient', !popup && await p.getByRole('status').isVisible())
await p.getByLabel('More guests').click()
ok('guest stepper', (await p.locator('span.tabular-nums').filter({ hasText: /^3$/ }).count()) > 0)
// album lightbox
await p.getByLabel('Open photo 1 of 4').scrollIntoViewIfNeeded(); await p.getByLabel('Open photo 1 of 4').click()
ok('lightbox opens', await p.getByRole('dialog').isVisible()); await p.getByLabel('Next photo').click()
ok('lightbox next', await p.getByText('2 / 4').isVisible())
ok('no horizontal overflow', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
console.log('page errors:', errs)
// reduced motion
const c2 = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' }); const q = await c2.newPage()
await q.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' }); await q.mouse.click(195, 400); await q.waitForTimeout(800)
ok('reduced motion: page scrolls & renders', await q.evaluate(() => document.querySelector('.inv-kankotri').scrollHeight > 3000))
await b.close()

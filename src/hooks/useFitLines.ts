import { useEffect } from 'react'

// Port of the original's fit-text pass: every script-font (.inv-script) element is shrunk
// until its longest word fits the narrowest ancestor, then [data-fit-group] siblings are
// unified, then [data-fit-line] single-line names are fitted.
let ctx: CanvasRenderingContext2D | null = null
function measure(el: Element, text: string) {
  ctx ??= document.createElement('canvas').getContext('2d')
  if (!ctx) return 0
  const o = getComputedStyle(el)
  ctx.font = `${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`
  return ctx.measureText(text).width
}
function available(el: HTMLElement, root: HTMLElement) {
  let min = Infinity
  for (let a: HTMLElement | null = el; a && a !== root.parentElement; a = a.parentElement) {
    if (!a.clientWidth) continue
    const s = getComputedStyle(a)
    min = Math.min(min, a.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight))
  }
  return min
}

function fit(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('.inv-script').forEach((n) => {
    n.dataset.fitBase ??= n.style.fontSize
    n.style.fontSize = n.dataset.fitBase
    const text = n.textContent?.trim()
    if (!text) return
    const words = getComputedStyle(n).whiteSpace.includes('nowrap') ? [text] : text.split(/\s+/)
    const widest = Math.max(...words.map((w) => measure(n, w)))
    const avail = available(n, root)
    if (widest > avail && avail > 0) n.style.fontSize = `${(parseFloat(getComputedStyle(n).fontSize) * avail * 0.96) / widest}px`
  })
  const groups = new Map<string, HTMLElement[]>()
  root.querySelectorAll<HTMLElement>('.inv-script[data-fit-group]').forEach((e) => groups.set(e.dataset.fitGroup!, [...(groups.get(e.dataset.fitGroup!) ?? []), e]))
  for (const els of groups.values()) {
    let size = Math.max(...els.map((e) => parseFloat(getComputedStyle(e).fontSize)))
    for (const o of els) {
      o.style.fontSize = `${size}px`
      const text = o.textContent?.trim() ?? ''
      const words = getComputedStyle(o).whiteSpace.includes('nowrap') ? [text] : text.split(/\s+/)
      const widest = Math.max(...words.map((w) => measure(o, w)))
      const avail = available(o, root)
      if (widest > avail && avail > 0) size = (size * avail * 0.96) / widest
    }
    for (const e of els) e.style.fontSize = `${size}px`
  }
  root.querySelectorAll<HTMLElement>('[data-fit-line]').forEach((e) => {
    e.style.fontSize = ''
    const w = e.clientWidth, sw = e.scrollWidth
    if (w > 0 && sw > w) e.style.fontSize = `${(parseFloat(getComputedStyle(e).fontSize) * (w / sw) * 0.98).toFixed(2)}px`
  })
}

export function useFitLines(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current
    if (!root) return
    let raf = 0
    const run = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => fit(root)) }
    run()
    void document.fonts?.ready.then(run)
    const ro = new ResizeObserver(run)
    ro.observe(root)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [ref])
}

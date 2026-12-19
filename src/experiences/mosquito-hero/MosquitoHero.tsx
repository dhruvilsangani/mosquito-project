import { useEffect, useRef } from 'react'
import './hero-alignment.css'

type Mosquito = {
  x: number
  y: number
  dx: number
  dy: number
  scale: number
  angle: number
  direction: number
  phase: number
}

function makeSwarm(width: number, height: number) {
  // The preview uses the same seed on every visit and reserves the middle for the copy.
  let seed = 94
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  const small = width < 760
  const swarm: Mosquito[] = []

  for (let i = 0; i < (small ? 26 : 52); i++) {
    let x: number
    let y: number
    do {
      x = 0.04 + random() * 0.92
      y = 0.06 + random() * 0.88
    } while (
      (Math.abs(x - 0.5) < (small ? 0.46 : 0.34) && Math.abs(y - 0.5) < 0.12) ||
      (Math.abs(x - 0.5) < (small ? 0.36 : 0.17) && y > 0.5 && y < 0.74)
    )
    swarm.push({
      x: x * width, y: y * height, dx: 0, dy: 0,
      scale: 0.38 + random() * 0.47,
      angle: random() * 1.25 - 0.62,
      direction: random() < 0.5 ? -1 : 1,
      phase: random() * 6.28,
    })
  }
  return swarm
}

function mountSwarm(canvas: HTMLCanvasElement, hero: HTMLElement, ctx: CanvasRenderingContext2D) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const legs = new Path2D('M4 0l7 3M1 1l5 4 2 5M0 1l-4 5 -6 2M-1 1l-7 3 -7 0M2 1l0 4 -3 4')
  let swarm: Mosquito[] = []
  let width = 0
  let height = 0
  let frame: number | null = null
  let cursor: { x: number; y: number } | null = null
  let inView = true
  let disposed = false

  // Measure once on layout changes. Keep the original drift and pointer forces.
  type Area = { left: number; right: number; top: number; bottom: number }
  let protectedAreas: Area[] = []
  const subjects = Array.from(hero.querySelectorAll<HTMLElement>(
    '.tmp-notes__specimen, .tmp-notes__wing, .tmp-notes__note, .tmp-notes__note svg, h1, .hero-tagline, .hero-interest'
  ))

  function measure() {
    if (disposed) return
    const box = canvas.getBoundingClientRect()
    const sx = width / (box.width || 1)
    const sy = height / (box.height || 1)
    const areas: Area[] = []
    for (const element of subjects) {
      let bounds: DOMRect[] = [element.getBoundingClientRect()]
      if (element.matches('h1, .hero-tagline')) {
        // Only protect actual lines of text, even when the heading wraps.
        const range = document.createRange()
        range.selectNodeContents(element)
        const lines = Array.from(range.getClientRects())
        if (lines.length) bounds = lines
      }
      for (const r of bounds) {
        if (r.width < 1 || r.height < 1) continue
        areas.push({
          left: (r.left - box.left) * sx, right: (r.right - box.left) * sx,
          top: (r.top - box.top) * sy, bottom: (r.bottom - box.top) * sy,
        })
      }
    }
    protectedAreas = areas
    if (motion.matches && width && height) render(0)
  }

  function opacityAt(x: number, y: number) {
    let alpha = 1
    for (const area of protectedAreas) {
      const distance = Math.max(area.left - x, x - area.right, area.top - y, y - area.bottom)
      if (distance <= 16) return 0
      if (distance < 36) alpha = Math.min(alpha, (distance - 16) / 20)
    }
    return alpha
  }

  function render(t: number) {
    const still = motion.matches
    const radius = Math.min(135, width * 0.26)
    ctx.clearRect(0, 0, width, height)
    for (const m of swarm) {
      const phase = m.phase + t * 0.00062
      const x = m.x + (still ? 0 : Math.sin(phase) * 10)
      const y = m.y + (still ? 0 : Math.cos(phase * 1.4) * 7)

      // Measure from the drifting home position to avoid oscillating at the boundary.
      const a = cursor ? x - cursor.x : 0
      const b = cursor ? y - cursor.y : 0
      const dist = Math.hypot(a, b)
      const push = cursor && !still && dist < radius ? (radius - dist) * 0.84 : 0
      const ease = push ? 0.23 : 0.065
      m.dx += ((push ? (a / (dist || 1)) * push : 0) - m.dx) * ease
      m.dy += ((push ? (b / (dist || 1)) * push : 0) - m.dy) * ease

      // Apply the fade after movement so even a repelled insect clears the lettering.
      const opacity = opacityAt(x + m.dx, y + m.dy)
      if (opacity === 0) continue
      ctx.save()
      ctx.translate(x + m.dx, y + m.dy)
      ctx.rotate(m.angle)
      ctx.scale(m.scale * m.direction, m.scale)
      ctx.fillStyle = ctx.strokeStyle = '#dedfb4'
      ctx.globalAlpha = m.scale * 0.6 * opacity
      ctx.beginPath()
      ctx.ellipse(-3, 1, 6, 1.45, -0.12, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(3, 0, 2, 0, Math.PI * 2)
      ctx.fill()
      ctx.lineWidth = 0.85
      ctx.stroke(legs)
      ctx.globalAlpha = m.scale * 0.42 * opacity
      for (const sign of [-1, 1]) {
        ctx.beginPath()
        ctx.ellipse(sign * 5, -4, 7.2, 2.15, -sign * 0.68, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
    }
  }

  function tick(t: number) {
    frame = null
    if (disposed || !inView || document.hidden || motion.matches || !width || !height) return
    render(t)
    frame = requestAnimationFrame(tick)
  }

  function sync() {
    if (frame !== null) cancelAnimationFrame(frame)
    frame = null
    if (disposed || !inView || document.hidden || !width || !height) {
      cursor = null
      return
    }
    if (motion.matches) {
      cursor = null
      for (const m of swarm) m.dx = m.dy = 0
      render(0)
    } else {
      frame = requestAnimationFrame(tick)
    }
  }

  function resize() {
    if (disposed) return
    width = canvas.clientWidth
    height = canvas.clientHeight
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    swarm = makeSwarm(width, height)
    measure()
    cursor = null
    sync()
  }

  function move(event: PointerEvent) {
    if (motion.matches || !inView) return
    const box = canvas.getBoundingClientRect()
    if (!box.width || !box.height) return
    cursor = {
      x: (event.clientX - box.left) * width / box.width,
      y: (event.clientY - box.top) * height / box.height,
    }
  }

  function release() { cursor = null }

  // The canvas is transparent to input. Events on the hero also reach the CTA.
  hero.addEventListener('pointermove', move, { passive: true })
  hero.addEventListener('pointerdown', move, { passive: true })
  hero.addEventListener('pointerleave', release)
  hero.addEventListener('pointercancel', release)
  hero.addEventListener('pointerup', release)
  window.addEventListener('blur', release)
  window.addEventListener('scroll', release, { passive: true })
  motion.addEventListener('change', sync)
  document.addEventListener('visibilitychange', sync)
  const size = new ResizeObserver(resize)
  size.observe(canvas)
  const layout = new ResizeObserver(measure)
  subjects.forEach(element => layout.observe(element))
  window.addEventListener('resize', measure)
  void document.fonts?.ready.then(measure)
  const visibility = typeof IntersectionObserver === 'undefined' ? null :
    new IntersectionObserver(([entry]) => {
      inView = Boolean(entry?.isIntersecting)
      sync()
    })
  visibility?.observe(hero)
  resize()

  return () => {
    disposed = true
    if (frame !== null) cancelAnimationFrame(frame)
    size.disconnect()
    layout.disconnect()
    window.removeEventListener('resize', measure)
    visibility?.disconnect()
    motion.removeEventListener('change', sync)
    document.removeEventListener('visibilitychange', sync)
    window.removeEventListener('blur', release)
    window.removeEventListener('scroll', release)
    hero.removeEventListener('pointermove', move)
    hero.removeEventListener('pointerdown', move)
    hero.removeEventListener('pointerleave', release)
    hero.removeEventListener('pointercancel', release)
    hero.removeEventListener('pointerup', release)
  }
}

export function MosquitoHero() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    const hero = canvas?.closest<HTMLElement>('.hero') ?? canvas?.parentElement?.parentElement
    if (!canvas || !ctx || !hero) return
    return mountSwarm(canvas, hero, ctx)
  }, [])

  return (
    <div className="hero-art" aria-hidden="true"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <canvas ref={ref} style={{ position: 'absolute', inset: 0, display: 'block', width: '100%', height: '100%', minWidth: 0, minHeight: 0, pointerEvents: 'none' }} />
    </div>
  )
}

export default MosquitoHero

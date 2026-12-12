import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'

/**
 * Profile picture rendered as a particle cloud. The photo is decoded into
 * an offscreen canvas, sampled on a fine grid, and each pixel's tone decides
 * whether it becomes a dot, how large it renders and how close it sits.
 * Dots sweep in left→right on load, twinkle with individual phase, follow
 * the cursor with tone-as-depth parallax, and a scan of light passes over
 * the surface every few seconds.
 *
 * The tone mapping is theme-adaptive so the portrait reads correctly in
 * both modes — never like a photographic negative. Dark mode draws with
 * luminous ink, so luminance drives density: bright pixels burn bright
 * while shadows dissolve into sparse constellations. Light mode draws with
 * dark ink on warm paper, so the mapping inverts: darkness drives density
 * and the cloud renders like a print, with bright areas falling away into
 * the paper. Both variants are prebuilt from one deterministic random
 * stream, so a theme switch morphs the same constellation into the other
 * mapping instead of reshuffling it.
 *
 * Static single frame under prefers-reduced-motion, paused while
 * off-screen or when the tab is hidden, and falls back to the plain photo
 * if the pixel data can't be read (decode failure / CORS taint).
 */

const SAMPLE = 640 // decode size
const STEP = 3 // grid step → fine detail without melting low-end GPUs
const LEVELS = 12 // alpha buckets for fast batched draws
const SWEEP_PERIOD = 5.2 // seconds between scan sweeps
const SWEEP_DUR = 1.3
const TAU = Math.PI * 2

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v)
const ALPHAS = Array.from(
  { length: LEVELS },
  (_, L) => ((L + 0.5) / LEVELS).toFixed(3),
)

/* Deterministic RNG (mulberry32): both theme variants draw the same values
   per grid cell, so the two clouds stay phase-aligned — switching themes
   morphs the constellation instead of reshuffling it. */
const mulberry32 = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

export default function ParticlePortrait() {
  const canvasRef = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let variants = null // { light, dark } clouds — one per theme's ink
    let dots = null
    let W = 0, H = 0, DPR = 1, SPAN = 0, CX = 0, CY = 0
    let ink = [22, 33, 29]
    let raf = 0
    let running = false // rAF loop active
    let inView = true
    let elapsedBase = 0, startT = -1, lastT = 0, sweepT = -2.0
    let mx = 0, my = 0, tmx = 0, tmy = 0 // eased pointer parallax

    const buckets = Array.from({ length: LEVELS }, () => [])

    const readInk = () => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue('--text').trim()
      const m = /^#([0-9a-f]{6})$/i.exec(raw)
      if (m) {
        const n = parseInt(m[1], 16)
        ink = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
      }
    }

    /* Theme lives on <html data-theme>; no attribute = light. */
    const isDark = () =>
      document.documentElement.getAttribute('data-theme') === 'dark'

    /* Activate the cloud built for the current theme's ink. If that variant
       came out empty (extreme photo tones), fall back to any non-empty one. */
    const applyTheme = () => {
      if (!variants) return
      dots = (isDark() ? variants.dark : variants.light) ||
        variants.dark || variants.light
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      DPR = Math.min(2, window.devicePixelRatio || 1)
      W = Math.max(1, rect.width)
      H = Math.max(1, rect.height)
      canvas.width = Math.round(W * DPR)
      canvas.height = Math.round(H * DPR)
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
      SPAN = Math.min(W, H) * 0.96
      CX = W * 0.5
      CY = H * 0.5
    }

    /* Photo → point cloud. `inkDark` picks the tone mapping for the theme's
       ink: dark mode (light ink) maps luminance directly — bright pixels
       glow, shadows dissolve. Light mode (dark ink) inverts it — darkness
       drives density so the cloud reads like a print on paper, never a
       negative. Six randoms are drawn per cell in both mappings so the two
       clouds stay aligned for clean theme morphs. */
    const build = (img, inkDark) => {
      const off = document.createElement('canvas')
      off.width = SAMPLE
      off.height = SAMPLE
      const octx = off.getContext('2d', { willReadFrequently: true })
      octx.drawImage(img, 0, 0, SAMPLE, SAMPLE)
      let data
      try {
        data = octx.getImageData(0, 0, SAMPLE, SAMPLE).data
      } catch {
        return null // tainted canvas (CORS) — fall back to the plain photo
      }

      const rnd = mulberry32(0x9e3779b9)
      const out = []
      for (let y = 0; y < SAMPLE; y += STEP) {
        for (let x = 0; x < SAMPLE; x += STEP) {
          const rKeep = rnd(), rSz = rnd(), rA = rnd()
          const rFl = rnd(), rPh = rnd(), rT0 = rnd()
          const i = (y * SAMPLE + x) * 4
          const L =
            (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255
          const tone = inkDark ? L : 1 - L // what this ink renders densest
          if (tone > 0.965) continue // background / blown-out extreme
          const p = Math.pow(clamp((tone - 0.02) / 0.93, 0, 1), 1.15)
          if (rKeep > 0.07 + 0.93 * p) continue // sparse where the tone fades
          out.push({
            x: x / SAMPLE - 0.5,
            y: y / SAMPLE - 0.5,
            z: (tone - 0.4) * 0.9, // densest tone → closest
            sz: (0.55 + 1.45 * p) * (0.85 + 0.3 * rSz),
            a: clamp(0.1 + 0.9 * p * (0.75 + 0.25 * rA), 0, 1),
            fl: rFl < 0.16,
            ph: rPh * TAU,
            t0: (x / SAMPLE) * 1.7 + rT0 * 0.55, // left→right reveal
          })
        }
      }
      return out.length > 0 ? out : null
    }

    const draw = (now) => {
      const dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0.016
      lastT = now
      const t = now / 1000
      if (startT < 0) startT = t
      const elapsed = elapsedBase + (t - startT)

      mx += (tmx - mx) * Math.min(1, dt * 4)
      my += (tmy - my) * Math.min(1, dt * 4)

      if (!REDUCED) {
        sweepT += dt
        if (sweepT > SWEEP_PERIOD) sweepT = 0
      }
      const sweeping = sweepT >= 0 && sweepT < SWEEP_DUR
      const sweepX = sweeping ? (sweepT / SWEEP_DUR) * 1.3 - 0.65 : -9

      ctx.clearRect(0, 0, W, H)
      if (!dots) return

      const breathe = REDUCED ? 1 : 1 + 0.008 * Math.sin(t * 0.8)
      const span = SPAN * breathe
      buckets.forEach((b) => {
        b.length = 0
      })

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]

        let k = 1
        if (!REDUCED) {
          k = clamp((elapsed - d.t0) / 0.5, 0, 1)
          if (k <= 0) continue
          k *= k
        }

        let a = d.a
        if (d.fl && !REDUCED) a *= 0.62 + 0.38 * Math.sin(t * 2.3 + d.ph)
        a *= k
        if (sweeping && Math.abs(d.x - sweepX) < 0.045) a = Math.min(1, a * 1.9)

        const lv = (a * LEVELS) | 0
        if (lv <= 0) continue

        const rise = REDUCED ? 0 : (1 - k) * 12
        const px = CX + d.x * span + d.z * mx * 26
        const py = CY + d.y * span + d.z * my * 16 + rise
        const r = d.sz * (span / 560)
        buckets[Math.min(lv, LEVELS - 1)].push(px - r * 0.5, py - r * 0.5, r)
      }

      const [r0, g0, b0] = ink
      for (let L = 0; L < LEVELS; L++) {
        const arr = buckets[L]
        if (!arr.length) continue
        ctx.fillStyle = `rgba(${r0},${g0},${b0},${ALPHAS[L]})`
        for (let q = 0; q < arr.length; q += 3) {
          ctx.fillRect(arr[q], arr[q + 1], arr[q + 2], arr[q + 2])
        }
      }
    }

    const loop = (now) => {
      draw(now)
      if (running) raf = requestAnimationFrame(loop)
    }

    /* Save the reveal/sweep clock when pausing so it resumes seamlessly. */
    const start = () => {
      if (running || REDUCED || !dots || !inView || document.hidden) return
      running = true
      startT = -1
      lastT = 0
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      if (!running) return
      running = false
      cancelAnimationFrame(raf)
      if (startT >= 0) elapsedBase += performance.now() / 1000 - startT
      startT = -1
      lastT = 0
    }

    readInk()
    resize()

    const onPointerMove = (e) => {
      if (REDUCED || e.pointerType !== 'mouse') return
      tmx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2
      tmy = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2
    }
    const onResize = () => {
      resize()
      if (REDUCED && dots) draw(performance.now())
    }
    const onVisibility = () => (document.hidden ? stop() : start())

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        if (inView) {
          if (REDUCED && dots) draw(performance.now())
          else start()
        } else {
          stop()
        }
      },
      { threshold: 0.05 },
    )
    io.observe(canvas)

    /* Repaint with the new theme's ink (and its tone mapping) when
       data-theme flips. While the loop is paused (hidden tab / scrolled
       away) draw one frame now so the canvas never shows the previous
       theme's rendering. */
    const themeObserver = new MutationObserver(() => {
      readInk()
      applyTheme()
      if (dots && (REDUCED || !running)) draw(performance.now())
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)

    const img = new Image()
    img.crossOrigin = 'anonymous' // avatar CDN sends CORS headers
    img.onload = () => {
      /* Prebuild both ink mappings once — theme switches then swap clouds
         instead of re-decoding and re-rolling the constellation. */
      variants = { dark: build(img, true), light: build(img, false) }
      if (!variants.dark && !variants.light) {
        setFailed(true)
        return
      }
      applyTheme()
      if (REDUCED) draw(performance.now())
      else start()
    }
    img.onerror = () => setFailed(true)
    img.src = profile.avatar

    return () => {
      stop()
      io.disconnect()
      themeObserver.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('visibilitychange', onVisibility)
      img.onload = null
      img.onerror = null
    }
  }, [])

  if (failed) {
    return (
      <img
        className="portrait-fallback"
        src={profile.avatar}
        alt={`Portrait of ${profile.name}`}
      />
    )
  }

  return (
    <canvas
      ref={canvasRef}
      className="portrait-canvas"
      role="img"
      aria-label={`Portrait of ${profile.name} rendered as particles`}
    />
  )
}

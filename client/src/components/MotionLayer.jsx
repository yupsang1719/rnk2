import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SECTION_SELECTOR = 'main section'
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Site-wide motion that needs no per-component wiring:
 *  - sections get `is-in` when they scroll into view (CSS staggers their headings),
 *  - images that are still downloading fade in once loaded.
 * Re-scans whenever the page content changes (route changes, content loading).
 */
export default function MotionLayer() {
  const { pathname } = useLocation()

  useEffect(() => {
    const main = document.querySelector('main')
    if (!main) return undefined

    if (reducedMotion() || typeof IntersectionObserver === 'undefined') {
      main.querySelectorAll(SECTION_SELECTOR).forEach((s) => s.classList.add('is-in'))
      return undefined
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )

    const settle = (img) => {
      img.classList.remove('img-pending')
      img.classList.add('img-ready')
    }

    // Tracked per run, so a re-run (route change, dev double-mount) re-observes everything.
    const observed = new WeakSet()

    const scan = () => {
      main.querySelectorAll(SECTION_SELECTOR).forEach((s) => {
        if (observed.has(s) || s.classList.contains('is-in')) return
        observed.add(s)
        s.classList.add('motion-tracked')
        io.observe(s)
      })
      main.querySelectorAll('img:not(.motion-img)').forEach((img) => {
        img.classList.add('motion-img')
        // Only hide images we saw still loading, so nothing can get stuck invisible.
        if (img.complete) return
        img.classList.add('img-pending')
        img.addEventListener('load', () => settle(img), { once: true })
        img.addEventListener('error', () => settle(img), { once: true })
      })
    }

    scan()
    const mo = new window.MutationObserver(scan)
    mo.observe(main, { childList: true, subtree: true })
    return () => {
      mo.disconnect()
      io.disconnect()
    }
  }, [pathname])

  return null
}

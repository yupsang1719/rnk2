import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

const SEEN_KEY = 'rnk2-intro-seen'
const BUILD_MS = 2150 // build sequence, then the block flies to the header logo
const EXIT_MS = 750

// The icon occupies x 12–122 of the 329-wide horizontal logo.
const ICON_LEFT = 12 / 329
const ICON_WIDTH = 110 / 329

function shouldPlay() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return !window.sessionStorage.getItem(SEEN_KEY)
  } catch {
    return false
  }
}

/**
 * First-visit intro. Brick walls rise, a tower crane's trolley carries the RNK2
 * block over the house and lowers it onto the roof, the windows light up — then
 * the block flies into the header logo while the intro dissolves into the page.
 * Plays once per tab session, never for reduced motion; any click or key skips.
 */
export default function IntroBuild() {
  const [phase, setPhase] = useState(() => (shouldPlay() ? 'play' : 'done'))
  const blockRef = useRef(null)
  const flyerRef = useRef(null)

  // While the intro runs: hold the hero entrance and hide the header logo,
  // which the flying block will "become".
  useLayoutEffect(() => {
    if (phase === 'done') return undefined
    const root = document.documentElement
    root.classList.add('has-intro')
    return () => root.classList.remove('has-intro')
  }, [phase])

  // The hero's delayed entrance outlives the intro by a moment, so removing it
  // never cuts an animation short.
  const [playsIntro] = useState(() => phase !== 'done')
  useLayoutEffect(() => {
    if (!playsIntro) return undefined
    const root = document.documentElement
    root.classList.add('intro-delay')
    const t = window.setTimeout(() => root.classList.remove('intro-delay'), 4500)
    return () => {
      window.clearTimeout(t)
      root.classList.remove('intro-delay')
    }
  }, [playsIntro])

  // Mark as seen once it has actually started (not in the state initialiser,
  // which React may run twice).
  useEffect(() => {
    if (phase === 'done') return
    try {
      window.sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      // Private mode etc. — the intro may simply play again.
    }
  }, [phase])

  const skipped = useRef(false)
  const exit = useCallback((e) => {
    if (e) skipped.current = true // a click or key, not the timer
    setPhase((p) => (p === 'play' ? 'exit' : p))
  }, [])

  // If skipped early, let the hero appear straight away instead of waiting out its delay.
  useEffect(() => {
    if (phase === 'done' && skipped.current) document.documentElement.classList.remove('intro-delay')
  }, [phase])

  useEffect(() => {
    if (phase !== 'play') return undefined
    const t = window.setTimeout(() => exit(), BUILD_MS)
    window.addEventListener('keydown', exit)
    window.addEventListener('pointerdown', exit)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('keydown', exit)
      window.removeEventListener('pointerdown', exit)
    }
  }, [phase, exit])

  // Fly the block from the scene to the header logo (FLIP with the Web Animations API).
  useLayoutEffect(() => {
    if (phase !== 'exit') return undefined
    const done = window.setTimeout(() => setPhase('done'), EXIT_MS + 50)
    const block = blockRef.current
    const flyer = flyerRef.current
    const logo = document.querySelector('.wordmark__logo')
    if (!block || !flyer || !logo || !flyer.animate) return () => window.clearTimeout(done)

    const from = block.getBoundingClientRect()
    const l = logo.getBoundingClientRect()
    const to = { left: l.left + l.width * ICON_LEFT, top: l.top, width: l.width * ICON_WIDTH, height: l.height }

    Object.assign(flyer.style, {
      left: `${from.left}px`,
      top: `${from.top}px`,
      width: `${from.width}px`,
      height: `${from.height}px`,
      visibility: 'visible'
    })
    const dx = to.left + to.width / 2 - (from.left + from.width / 2)
    const dy = to.top + to.height / 2 - (from.top + from.height / 2)
    const scale = to.height / from.height

    flyer.animate(
      [
        { transform: 'translate(0, 0) scale(1) rotate(0deg)' },
        { transform: `translate(${dx * 0.45}px, ${dy * 0.55 - 40}px) scale(${(1 + scale) / 1.6}) rotate(-6deg)`, offset: 0.5 },
        { transform: `translate(${dx}px, ${dy}px) scale(${scale}) rotate(0deg)` }
      ],
      { duration: EXIT_MS, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' }
    )
    // On the way, the white tile melts away and the icon turns into the header's on-dark version.
    const fadeOut = [{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }]
    const fadeIn = [{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1 }]
    const timing = { duration: EXIT_MS, fill: 'forwards' }
    flyer.querySelector('.intro-flyer__tile').animate(fadeOut, timing)
    flyer.querySelector('.intro-flyer__light').animate(fadeOut, timing)
    flyer.querySelector('.intro-flyer__dark').animate(fadeIn, timing)
    block.style.visibility = 'hidden'
    return () => window.clearTimeout(done)
  }, [phase])

  if (phase === 'done') return null

  return (
    <>
      <div className={`intro-build${phase === 'exit' ? ' is-exiting' : ''}`} aria-hidden="true">
        <svg className="intro-build__scene" viewBox="0 0 260 170" fill="none">
          <defs>
            <linearGradient id="intro-stroke" gradientUnits="userSpaceOnUse" x1="20" y1="10" x2="250" y2="160">
              <stop offset="0%" stopColor="#8FC6F5" />
              <stop offset="55%" stopColor="#A9B8FF" />
              <stop offset="100%" stopColor="#7FE0F5" />
            </linearGradient>
            <pattern id="intro-bricks" width="14" height="8" patternUnits="userSpaceOnUse" x="48" y="154">
              <rect width="14" height="8" fill="rgba(74, 151, 224, 0.16)" />
              <path d="M0 0.5 H14 M0 4.5 H14 M7 0.5 V4.5 M0 4.5 V8 M14 4.5 V8" stroke="rgba(143, 198, 245, 0.35)" strokeWidth="0.6" />
            </pattern>
            <radialGradient id="intro-glow">
              <stop offset="0%" stopColor="#FFD98A" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FFB547" stopOpacity="0" />
            </radialGradient>
            <clipPath id="intro-below-jib">
              <rect x="0" y="29" width="260" height="141" />
            </clipPath>
          </defs>

          {/* Brick courses rising from the ground. */}
          <g className="ib-bricks">
            <rect x="48" y="96" width="104" height="58" fill="url(#intro-bricks)" />
          </g>

          {/* Window glow once the house is finished. */}
          <g className="ib-lights">
            <circle cx="69" cy="118" r="16" fill="url(#intro-glow)" />
            <circle cx="131" cy="118" r="16" fill="url(#intro-glow)" />
            <rect x="60" y="110" width="18" height="16" fill="#FFD98A" opacity="0.85" />
            <rect x="122" y="110" width="18" height="16" fill="#FFD98A" opacity="0.85" />
          </g>

          <g stroke="url(#intro-stroke)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {/* Ground */}
            <path className="ib-draw ib-ground" pathLength="1" d="M12 154 H248" />
            {/* House */}
            <path className="ib-draw ib-walls" pathLength="1" d="M48 154 V96 H152 V154" />
            <path className="ib-draw ib-roof" pathLength="1" d="M38 100 L100 50 L162 100" />
            <path className="ib-draw ib-roof ib-roof--inner" pathLength="1" d="M48 96 L100 55 L152 96" />
            <path className="ib-draw ib-door" pathLength="1" d="M89 154 V124 H111 V154" />
            <path className="ib-draw ib-win" pathLength="1" d="M60 110 H78 V126 H60 Z M69 110 V126 M60 118 H78" />
            <path className="ib-draw ib-win ib-win--2" pathLength="1" d="M122 110 H140 V126 H122 Z M131 110 V126 M122 118 H140" />
            {/* Tower crane: mast, lattice, jib, counter-jib, cab and ties */}
            <path className="ib-draw ib-mast" pathLength="1" d="M206 154 V29" />
            <path className="ib-draw ib-mast" pathLength="1" d="M218 154 V29" />
            <path className="ib-draw ib-lattice" pathLength="1" d="M206 154 L218 138 L206 122 L218 106 L206 90 L218 74 L206 58 L218 42 L206 29" />
            <path className="ib-draw ib-jib" pathLength="1" d="M84 27 H246" />
            <path className="ib-draw ib-jib ib-jib--chord" pathLength="1" d="M90 31 H206 M218 31 H246" />
            <path className="ib-draw ib-tie" pathLength="1" d="M212 8 L118 27 M212 8 L244 27 M206 27 L212 8 L218 27" />
            <path className="ib-draw ib-cab" pathLength="1" d="M219 33 H230 V43 H219 Z" />
          </g>
          <rect className="ib-fade ib-counterweight" x="234" y="32" width="11" height="10" rx="1" />

          {/* Trolley runs along the jib, then lowers the block on hook and slings. */}
          <g className="ib-trolley">
            <rect x="94" y="27.5" width="12" height="4" rx="1" fill="#BFE0FB" />
            <g clipPath="url(#intro-below-jib)">
              <g className="ib-load">
                <g className="ib-swing">
                  <path d="M100 -140 V52" stroke="#BFE0FB" strokeWidth="1" />
                  <path d="M97 52 H103 L100 57 Z" fill="#BFE0FB" />
                  <path d="M100 57 L87 64 M100 57 L113 64" stroke="#BFE0FB" strokeWidth="0.8" />
                  <g ref={blockRef} className="ib-block">
                    <rect x="86" y="64" width="28" height="24" rx="3" fill="#fff" />
                    <image href="/logos/rnk2-icon.svg" x="89.5" y="67.5" width="21" height="17" />
                  </g>
                </g>
              </g>
            </g>
          </g>
        </svg>

        <p className="intro-build__word">
          RNK2 <span>Properties</span>
        </p>
      </div>

      {/* The block that flies into the header logo. */}
      <div ref={flyerRef} className="intro-flyer" aria-hidden="true">
        <span className="intro-flyer__tile" />
        <img className="intro-flyer__light" src="/logos/rnk2-icon.svg" alt="" />
        <img className="intro-flyer__dark" src="/logos/rnk2-icon-on-dark.svg" alt="" />
      </div>
    </>
  )
}

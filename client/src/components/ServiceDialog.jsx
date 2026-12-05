import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Lightbox from './Lightbox'
import { IconArrow, IconClose, IconPlus } from './icons'
import { hidePhotoOnError } from '../utils/imageFallback'

// Paragraphs this short ("Your home. Your vision. Our craftsmanship.") read
// best as a big centred pull quote between the photo rows.
const QUOTE_MAX = 90
// Photo rows cycle through these layouts.
const LAYOUTS = ['left', 'right', 'center']

const paragraphsOf = (text) =>
  String(text || '')
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean)

/**
 * Turn the description and photos into a story: an opening line, then each
 * longer paragraph paired with the next photo (alternating left / right /
 * centre), short lines as pull quotes, spare photos as a strip, and the last
 * paragraph as the closing call to action.
 */
function buildStory(body, images) {
  const paragraphs = paragraphsOf(body)
  const lead = paragraphs.length > 1 ? paragraphs.shift() : ''
  const closing = paragraphs.length > 1 ? paragraphs.pop() : ''
  const blocks = []
  let photo = 0

  for (const text of paragraphs) {
    if (text.length <= QUOTE_MAX) {
      blocks.push({ kind: 'quote', text })
    } else if (photo < images.length) {
      blocks.push({ kind: 'photo', text, index: photo, layout: LAYOUTS[photo % LAYOUTS.length] })
      photo += 1
    } else {
      blocks.push({ kind: 'text', text })
    }
  }
  const rest = images.map((_, i) => i).slice(photo)
  if (rest.length) blocks.push({ kind: 'strip', indexes: rest })
  return { lead, blocks, closing }
}

// Fades and slides a story block in as it scrolls into the panel.
function useInView(rootRef) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setSeen(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          observer.disconnect()
        }
      },
      { root: rootRef.current, threshold: 0.2 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [rootRef])
  return [ref, seen]
}

function Block({ rootRef, className, children }) {
  const [ref, seen] = useInView(rootRef)
  return (
    <div ref={ref} className={`story-block ${className}${seen ? ' is-seen' : ''}`}>
      {children}
    </div>
  )
}

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// A photo that tilts gently towards the pointer and opens full size on click.
function StoryPhoto({ image, number, total, onOpen }) {
  const ref = useRef(null)
  const [portrait, setPortrait] = useState(false)

  function onMove(e) {
    if (reducedMotion() || e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`)
    ref.current.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`)
    ref.current.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`)
    ref.current.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`)
  }
  function onLeave() {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }

  return (
    <button
      ref={ref}
      type="button"
      className={`story-photo${portrait ? ' is-portrait' : ''}`}
      onClick={onOpen}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-label={`View photo ${number} of ${total} full size${image.alt ? `: ${image.alt}` : ''}`}
    >
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        onLoad={(e) => setPortrait(e.currentTarget.naturalHeight > e.currentTarget.naturalWidth * 1.05)}
        onError={hidePhotoOnError}
      />
      <span className="story-photo__glare" aria-hidden="true" />
      <span className="story-photo__zoom" aria-hidden="true">
        <IconPlus />
      </span>
    </button>
  )
}

// Full description and photos of one service, told as a scrolling story.
export default function ServiceDialog({ service, cta, onClose }) {
  const closeRef = useRef(null)
  const panelRef = useRef(null)
  const scrollRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [viewer, setViewer] = useState(null) // photo index open in the lightbox

  useEffect(() => {
    const previous = document.activeElement
    closeRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function onKeyDown(e) {
      // The photo viewer handles its own keys while it is open.
      if (document.querySelector('.lightbox')) return
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll('button, a[href]')
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previous?.focus?.()
    }
  }, [onClose])

  function onScroll() {
    const el = scrollRef.current
    const max = el.scrollHeight - el.clientHeight
    setProgress(max > 0 ? el.scrollTop / max : 1)
  }

  const images = (service.images || []).map((img) => ({
    src: img.url,
    thumb: img.thumbUrl,
    alt: img.alt || ''
  }))
  const lightboxImages = images.map((img) => ({ ...img, alt: img.alt || service.title }))
  const { lead, blocks, closing } = buildStory(service.body, images)
  const total = images.length

  return createPortal(
    <div className="service-dialog" role="dialog" aria-modal="true" aria-labelledby="service-dialog-title">
      <div className="service-dialog__backdrop" aria-hidden="true" onClick={onClose} />
      <div className="service-dialog__panel" ref={panelRef}>
        <div className="service-dialog__progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
        <button ref={closeRef} type="button" className="service-dialog__close" onClick={onClose} aria-label="Close">
          <IconClose />
        </button>

        <div className="service-dialog__scroll" ref={scrollRef} onScroll={onScroll}>
          <header className="story-head">
            {service.tagline && <span className="eyebrow story-head__tagline">{service.tagline}</span>}
            <h2 id="service-dialog-title" className="story-head__title">
              {service.heading || service.title}
            </h2>
            {lead && <p className="story-head__lead">{lead}</p>}
            {blocks.length > 0 && (
              <span className="story-head__hint mono" aria-hidden="true">
                Scroll to see more ↓
              </span>
            )}
          </header>

          {blocks.map((block, i) => {
            if (block.kind === 'quote') {
              return (
                <Block rootRef={scrollRef} className="story-quote" key={i}>
                  <p>{block.text}</p>
                </Block>
              )
            }
            if (block.kind === 'text') {
              return (
                <Block rootRef={scrollRef} className="story-text" key={i}>
                  <p className="project-copy">{block.text}</p>
                </Block>
              )
            }
            if (block.kind === 'strip') {
              return (
                <Block rootRef={scrollRef} className="story-strip" key={i}>
                  {block.indexes.map((idx) => (
                    <StoryPhoto key={idx} image={images[idx]} number={idx + 1} total={total} onOpen={() => setViewer(idx)} />
                  ))}
                </Block>
              )
            }
            return (
              <Block rootRef={scrollRef} className={`story-row story-row--${block.layout}`} key={i}>
                <StoryPhoto
                  image={images[block.index]}
                  number={block.index + 1}
                  total={total}
                  onOpen={() => setViewer(block.index)}
                />
                <div className="story-row__text">
                  <p className="project-copy">{block.text}</p>
                </div>
              </Block>
            )
          })}

          <Block rootRef={scrollRef} className="story-end">
            {closing && <p className="story-end__text">{closing}</p>}
            {cta && (
              <a href="#quote" className="btn btn--primary" onClick={onClose}>
                {cta}
                <IconArrow className="btn__arrow" />
              </a>
            )}
          </Block>
        </div>
      </div>

      {viewer !== null && (
        <Lightbox images={lightboxImages} initialIndex={viewer} title={service.title} onClose={() => setViewer(null)} />
      )}
    </div>,
    document.body
  )
}

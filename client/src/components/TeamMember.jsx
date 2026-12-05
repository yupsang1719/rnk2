import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { RichText } from '../content/text'
import { hidePhotoOnError } from '../utils/imageFallback'
import { IconChevron } from './icons'

const COLLAPSED_HEIGHT = 340

const initials = (name) =>
  String(name || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// "Ram Dhakal, Director | RNK2 Properties Ltd" → signature "Ram Dhakal" + the rest as a caption.
function splitSignoff(text) {
  const i = text.search(/[,|]/)
  if (i === -1) return { signature: text, caption: '' }
  return {
    signature: text.slice(0, i).trim(),
    caption: text.slice(i + 1).replace(/^\s*[,|]\s*/, '').trim()
  }
}

function useInView(ref) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return undefined
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    io.observe(node)
    return () => io.disconnect()
  }, [ref])
  return inView
}

function Portrait({ person }) {
  const ref = useRef(null)

  function onMove(e) {
    if (reducedMotion() || e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`)
    ref.current.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`)
    ref.current.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`)
    ref.current.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`)
  }
  function onLeave() {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }

  return (
    <div className="team-portrait" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}>
      <span className="team-portrait__frame" aria-hidden="true" />
      <div className="team-portrait__photo">
        {person.photo ? (
          <img src={person.photo.url} alt={person.name} loading="lazy" onError={hidePhotoOnError} />
        ) : (
          <span className="team-portrait__initials" aria-hidden="true">
            {initials(person.name)}
          </span>
        )}
        <span className="team-portrait__glare" aria-hidden="true" />
      </div>
      <span className="team-portrait__seal" aria-hidden="true">
        <span className="team-portrait__seal-mark" />
      </span>
    </div>
  )
}

export default function TeamMember({ person, index }) {
  const ref = useRef(null)
  const bodyRef = useRef(null)
  const inView = useInView(ref)
  const [expanded, setExpanded] = useState(false)
  const [fullHeight, setFullHeight] = useState(0)
  const bodyId = `team-message-${index}`

  // Measure the message so long ones can fold, and re-measure on resize.
  useLayoutEffect(() => {
    const node = bodyRef.current
    if (!node) return undefined
    const measure = () => setFullHeight(node.scrollHeight)
    measure()
    if (typeof window.ResizeObserver === 'undefined') return undefined
    const ro = new window.ResizeObserver(measure)
    Array.from(node.children).forEach((child) => ro.observe(child))
    return () => ro.disconnect()
  }, [person.message])

  const foldable = fullHeight > COLLAPSED_HEIGHT + 80
  const open = expanded || !foldable
  const { signature, caption } = splitSignoff(person.signoff || '')

  function toggle() {
    if (expanded) ref.current?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' })
    setExpanded((v) => !v)
  }

  return (
    <article
      ref={ref}
      className={`team-member team-member--${index % 2 ? 'right' : 'left'}${inView ? ' is-in' : ''}`}
    >
      <div className="team-member__profile">
        <Portrait person={person} />
        <div className="team-member__id">
          <h3 className="team-member__name">{person.name}</h3>
          {person.role && <p className="team-member__role">{person.role}</p>}
        </div>
      </div>

      {(person.messageHeading || person.message) && (
        <div className="team-member__message">
          <span className="team-member__quote-mark" aria-hidden="true">
            &ldquo;
          </span>
          {person.messageHeading && <h4 className="team-member__heading">{person.messageHeading}</h4>}

          <div
            id={bodyId}
            ref={bodyRef}
            className={`team-member__body${open ? ' is-open' : ''}`}
            style={{ maxHeight: open ? (fullHeight ? `${fullHeight}px` : 'none') : `${COLLAPSED_HEIGHT}px` }}
          >
            <RichText text={person.message} paragraphClass="project-copy" listClass="privacy-policy__list" />
          </div>

          {foldable && (
            <button
              type="button"
              className={`team-member__toggle${expanded ? ' is-expanded' : ''}`}
              aria-expanded={expanded}
              aria-controls={bodyId}
              onClick={toggle}
            >
              {expanded ? 'Show less' : `Keep reading ${person.name.split(' ')[0]}\u2019s message`}
              <IconChevron className="team-member__toggle-icon" aria-hidden="true" />
            </button>
          )}

          {signature && (
            <p className="team-member__signoff">
              <span className="team-member__signature">{signature}</span>
              {caption && <span className="team-member__caption">{caption}</span>}
            </p>
          )}
        </div>
      )}
    </article>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { IconArrow, IconChevron } from './icons'
import { useContent } from '../SiteData'
import SmartLink from './SmartLink'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const aboutRef = useRef(null)
  const { projects, c, content } = useContent('header')
  const about = content.about
  const links = c.navLinks.filter((link) => link.href !== '/#work' || projects.length > 0)
  const aboutLinks = [
    { label: about.navLabel, href: '/about' },
    ...(about.team.length > 0 ? [{ label: about.navTeamLabel, href: '/about#team' }] : [])
  ]
  const { pathname, hash } = useLocation()

  const closeMenu = () => setOpen(false)

  // Close the About us dropdown on navigation, outside clicks and Escape.
  useEffect(() => setAboutOpen(false), [pathname, hash])
  useEffect(() => {
    if (!aboutOpen) return undefined
    const onPointer = (e) => {
      if (!aboutRef.current?.contains(e.target)) setAboutOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setAboutOpen(false)
        aboutRef.current?.querySelector('button')?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [aboutOpen])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container site-header__bar">
        <Link to="/" className="wordmark" aria-label="RNK2 Properties Ltd — home">
          <img
            className="wordmark__logo"
            src="/logos/rnk2-horizontal-on-dark.svg"
            alt="RNK2 Properties Ltd"
            width="329"
            height="99"
          />
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <ul className="site-nav__links">
            {links.map((link, i) => (
              <li key={i}>
                <SmartLink to={link.href}>{link.label}</SmartLink>
              </li>
            ))}
            <li
              className={`nav-dropdown${aboutOpen ? ' is-open' : ''}`}
              ref={aboutRef}
            >
              <button
                type="button"
                className="nav-dropdown__toggle"
                aria-expanded={aboutOpen}
                aria-controls="about-menu"
                onClick={() => setAboutOpen((v) => !v)}
              >
                {about.navLabel}
                <IconChevron className="nav-dropdown__chevron" aria-hidden="true" />
              </button>
              <ul id="about-menu" className="nav-dropdown__menu">
                {aboutLinks.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
          <SmartLink to={c.ctaHref} className="btn btn--primary">
            {c.ctaLabel}
            <IconArrow className="btn__arrow" />
          </SmartLink>
        </nav>

        <button
          type="button"
          className="hamburger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      <nav
        id="mobile-menu"
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        aria-label="Mobile"
      >
        {links.map((link, i) => (
          <SmartLink key={i} to={link.href} onClick={closeMenu}>
            {link.label}
          </SmartLink>
        ))}
        {aboutLinks.map((link) => (
          <Link key={link.href} to={link.href} onClick={closeMenu}>
            {link.label}
          </Link>
        ))}
        <SmartLink to={c.ctaHref} className="btn btn--primary" onClick={closeMenu}>
          {c.ctaLabel}
          <IconArrow className="btn__arrow" />
        </SmartLink>
      </nav>
    </header>
  )
}

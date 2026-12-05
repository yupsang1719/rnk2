import { Fragment, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { IconArrow, IconChevron } from './icons'
import { useContent } from '../SiteData'
import SmartLink from './SmartLink'

const SERVICES_HREF = '/#services'

// A menu item that opens a list of links on hover, click or keyboard.
function NavDropdown({ id, label, links }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const { pathname, hash } = useLocation()

  // Close on navigation, outside clicks and Escape.
  useEffect(() => setOpen(false), [pathname, hash])
  useEffect(() => {
    if (!open) return undefined
    const onPointer = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        ref.current?.querySelector('button')?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <li className={`nav-dropdown${open ? ' is-open' : ''}`} ref={ref}>
      <button
        type="button"
        className="nav-dropdown__toggle"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <IconChevron className="nav-dropdown__chevron" aria-hidden="true" />
      </button>
      <ul id={id} className="nav-dropdown__menu">
        {links.map((link) => (
          <li key={link.href} className={link.divider ? 'nav-dropdown__divider' : undefined}>
            <SmartLink to={link.href}>{link.label}</SmartLink>
          </li>
        ))}
      </ul>
    </li>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { projects, c, content } = useContent('header')
  const { about, services } = content
  const links = c.navLinks.filter((link) => link.href !== '/#work' || projects.length > 0)

  const serviceLinks = [
    ...services.items.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
    { label: services.navAll, href: SERVICES_HREF, divider: true }
  ]
  const aboutLinks = [
    { label: about.navLabel, href: '/about' },
    ...(about.team.length > 0 ? [{ label: about.navTeamLabel, href: '/about#team' }] : [])
  ]

  const closeMenu = () => setOpen(false)

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 8)
      // Tuck the bar away while reading down the page; bring it back on any scroll up.
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 480)
        lastY = y
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${hidden && !open ? ' is-hidden' : ''}`}>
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
            {links.map((link, i) =>
              link.href === SERVICES_HREF ? (
                <NavDropdown key={i} id="services-menu" label={link.label} links={serviceLinks} />
              ) : (
                <li key={i}>
                  <SmartLink to={link.href}>{link.label}</SmartLink>
                </li>
              )
            )}
            <NavDropdown id="about-menu" label={about.navLabel} links={aboutLinks} />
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
          <Fragment key={i}>
            <SmartLink to={link.href} onClick={closeMenu}>
              {link.label}
            </SmartLink>
            {link.href === SERVICES_HREF &&
              services.items.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="mobile-menu__sub" onClick={closeMenu}>
                  {s.title}
                </Link>
              ))}
          </Fragment>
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

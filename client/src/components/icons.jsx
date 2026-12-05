const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}

export function IconStructural(props) {
  return (
    <svg {...base} {...props}>
      <path d="M5 4h14M5 20h14" />
      <path d="M9 4v16M15 4v16" />
      <path d="M9 4H5M15 4h4M9 20H5M15 20h4" />
    </svg>
  )
}

export function IconKitchen(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="10" width="18" height="11" rx="0.5" />
      <path d="M3 14h18M12 14v7" />
      <path d="M7 10V7a2 2 0 0 1 4 0" />
      <path d="M15 4v6M17.5 4v6M15 7h2.5" />
    </svg>
  )
}

export function IconPlumbing(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 9h10a4 4 0 0 1 4 4v1" />
      <path d="M4 13h9a1 1 0 0 1 1 1" />
      <path d="M4 7v8" />
      <path d="M9 9V6M7 6h4" />
      <path d="M16 14h4" />
      <path d="M18 17.5c-.7 1-1 1.7-1 2.2a1 1 0 0 0 2 0c0-.5-.3-1.2-1-2.2Z" />
    </svg>
  )
}

export function IconBrick(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="0.5" />
      <path d="M3 9.33h18M3 14.67h18" />
      <path d="M9 4v5.33M15 4v5.33M6 9.33v5.34M12 9.33v5.34M18 9.33v5.34M9 14.67V20M15 14.67V20" />
    </svg>
  )
}

export function IconDriveway(props) {
  return (
    <svg {...base} {...props}>
      <path d="M9 3 4 21M15 3l5 18" />
      <path d="M7.4 9h9.2M5.8 15h12.4" />
      <path d="M12 9v6M9.5 3.5v5M14.5 3.5v5M9 15v6M15 15v6" />
    </svg>
  )
}

export function IconArrow(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function IconPlus(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function IconCheck(props) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12.5 9.5 17 19 7" />
    </svg>
  )
}

export function IconSetSquare(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20V4h16" />
      <path d="M4 20 16 8" />
    </svg>
  )
}

export function IconClose(props) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function IconChevron(props) {
  return (
    <svg {...base} {...props}>
      <path d="M9 5l7 7-7 7" />
    </svg>
  )
}

export function IconPin(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s7-7.6 7-12a7 7 0 0 0-14 0c0 4.4 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  )
}

export function IconShield(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  )
}

export function IconPhone(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
    </svg>
  )
}

import { useContent } from '../SiteData'
import SmartLink from './SmartLink'
import { IconArrow, IconPhone } from './icons'

// Phones only: call and quote buttons fixed to the bottom of the screen.
export default function MobileActionBar() {
  const { settings, c } = useContent('header')
  const tel = settings.phone ? settings.phone.replace(/[^\d+]/g, '') : ''

  return (
    <div className="mobile-actions">
      {tel && (
        <a className="btn btn--ghost mobile-actions__call" href={`tel:${tel}`}>
          <IconPhone className="mobile-actions__icon" aria-hidden="true" />
          {c.mobileCallLabel}
        </a>
      )}
      <SmartLink to={c.ctaHref} className="btn btn--primary mobile-actions__quote">
        {c.ctaLabel}
        <IconArrow className="btn__arrow" />
      </SmartLink>
    </div>
  )
}

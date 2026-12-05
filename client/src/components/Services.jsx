import { useCallback, useState } from 'react'
import Reveal from './Reveal'
import ServiceDialog from './ServiceDialog'
import { useContent } from '../SiteData'
import { hidePhotoOnError } from '../utils/imageFallback'
import { IconArrow, IconCheck } from './icons'
import { SERVICE_ICONS } from './serviceIcons'

export default function Services() {
  const { c } = useContent('services')
  const [open, setOpen] = useState(null) // index of the service shown in the dialog
  const close = useCallback(() => setOpen(null), [])

  return (
    <section className="section section--mist" id="services">
      <div className="container">
        {c.label && <span className="section-label">{c.label}</span>}
        {c.heading && <h2>{c.heading}</h2>}
        {c.lede && <p className="lede">{c.lede}</p>}

        <div className="services-grid">
          {c.items.map((service, i) => {
            const Icon = SERVICE_ICONS[service.icon] || SERVICE_ICONS.structural
            const cover = service.images?.[0]
            return (
              <Reveal as="article" className="service-card" key={i}>
                <button
                  type="button"
                  className="service-card__button"
                  onClick={() => setOpen(i)}
                  aria-haspopup="dialog"
                >
                  <span className="service-card__media">
                    {cover ? (
                      <img src={cover.thumbUrl} alt={cover.alt || service.title} loading="lazy" onError={hidePhotoOnError} />
                    ) : (
                      <Icon className="service-card__icon" aria-hidden="true" />
                    )}
                    {service.images?.length > 1 && (
                      <span className="service-card__count mono">{service.images.length} photos</span>
                    )}
                  </span>
                  <span className="service-card__body">
                    {service.tagline && <span className="service-card__tagline mono">{service.tagline}</span>}
                    <span className="service-card__title">{service.title}</span>
                    {service.summary && <span className="service-card__summary">{service.summary}</span>}
                    <span className="service-card__more mono">
                      Read more
                      <IconArrow className="service-card__more-icon" />
                    </span>
                  </span>
                </button>
              </Reveal>
            )
          })}
        </div>

        {c.list.length > 0 && (
          <div className="services-list">
            {c.listHeading && <h3 className="services-list__heading">{c.listHeading}</h3>}
            <ul className="services-list__items">
              {c.list.map((item, i) => (
                <li key={i}>
                  <IconCheck className="services-list__icon" aria-hidden="true" />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {open !== null && c.items[open] && (
        <ServiceDialog service={c.items[open]} cta={c.cta} onClose={close} />
      )}
    </section>
  )
}

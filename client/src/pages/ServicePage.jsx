import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useContent } from '../SiteData'
import ServiceStory from '../components/ServiceStory'
import QuoteCTA from '../components/QuoteCTA'
import { IconArrow } from '../components/icons'
import { SERVICE_ICONS } from '../components/serviceIcons'
import { hidePhotoOnError } from '../utils/imageFallback'
import NotFound from './NotFound'

const DEFAULT_TITLE = document.title

export default function ServicePage() {
  const { slug } = useParams()
  const { c, content } = useContent('services')
  const titleSuffix = content.seo.projectTitleSuffix
  const service = c.items.find((s) => s.slug === slug)

  useEffect(() => {
    if (service) document.title = titleSuffix ? `${service.title} ${titleSuffix}` : service.title
    return () => {
      document.title = DEFAULT_TITLE
    }
  }, [service, titleSuffix])

  if (!service) return <NotFound />

  const others = c.items.filter((s) => s.slug !== slug)

  return (
    <>
      <section className="hero project-hero service-hero">
        <div className="hero__tick" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="project-hero__meta">
            <Link to="/#services" className="project-hero__back mono">
              <IconArrow className="project-hero__back-icon" />
              {c.back}
            </Link>
            <span className="project-hero__tag mono">{service.title}</span>
          </div>
          {service.tagline && <span className="eyebrow project-hero__eyebrow">{service.tagline}</span>}
          <h1 className="project-hero__title service-hero__title">{service.heading || service.title}</h1>
        </div>
      </section>

      <section className="section section--light service-page">
        <div className="container">
          <ServiceStory key={slug} service={service} cta={c.cta} />
        </div>
      </section>

      {others.length > 0 && (
        <section className="section section--mist service-others">
          <div className="container">
            {c.otherHeading && <h2 className="service-others__heading">{c.otherHeading}</h2>}
            <ul className="service-others__list">
              {others.map((s) => {
                const Icon = SERVICE_ICONS[s.icon] || SERVICE_ICONS.structural
                const cover = s.images?.[0]
                return (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className="service-others__link">
                      <span className="service-others__media">
                        {cover ? (
                          <img src={cover.thumbUrl} alt="" loading="lazy" onError={hidePhotoOnError} />
                        ) : (
                          <Icon className="service-others__icon" aria-hidden="true" />
                        )}
                      </span>
                      <span className="service-others__title">{s.title}</span>
                      <IconArrow className="service-others__arrow" aria-hidden="true" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      )}

      <QuoteCTA />
    </>
  )
}

import Reveal from './Reveal'
import { useContent } from '../SiteData'
import { hidePhotoOnError } from '../utils/imageFallback'

export default function Certifications() {
  const { c } = useContent('certifications')
  if (!c.items?.length) return null

  return (
    <section className="section section--light certifications" id="certifications">
      <div className="container certifications__layout">
        <div className="certifications__intro">
          {c.label && <span className="section-label">{c.label}</span>}
          {c.heading && <h2>{c.heading}</h2>}
          {c.lede && <p className="lede">{c.lede}</p>}
        </div>

        <ul className="cert-list">
          {c.items.map((cert, i) => (
            <Reveal as="li" className="cert-card" key={i}>
              <div className="cert-card__logo">
                {cert.logo && (
                  <img src={cert.logo.url} alt={`${cert.name} logo`} loading="lazy" onError={hidePhotoOnError} />
                )}
              </div>
              <div className="cert-card__body">
                <h3 className="cert-card__name">{cert.name}</h3>
                {cert.detail && <p className="cert-card__detail">{cert.detail}</p>}
                {cert.number && <p className="cert-card__number mono">{cert.number}</p>}
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

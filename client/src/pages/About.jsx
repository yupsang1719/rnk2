import { useEffect } from 'react'
import Reveal from '../components/Reveal'
import QuoteCTA from '../components/QuoteCTA'
import { useContent } from '../SiteData'
import { RichText } from '../content/text'
import { hidePhotoOnError } from '../utils/imageFallback'

const DEFAULT_TITLE = document.title

const initials = (name) =>
  String(name || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')

export default function About() {
  const { c, content } = useContent('about')
  const titleSuffix = content.seo.projectTitleSuffix

  useEffect(() => {
    document.title = titleSuffix ? `${c.title} ${titleSuffix}` : c.title
    return () => {
      document.title = DEFAULT_TITLE
    }
  }, [c.title, titleSuffix])

  return (
    <>
      <section className="hero project-hero">
        <div className="hero__tick" aria-hidden="true" />
        <div className="container hero__inner">
          {c.eyebrow && <span className="eyebrow project-hero__eyebrow">{c.eyebrow}</span>}
          <h1 className="project-hero__title">{c.title}</h1>
        </div>
      </section>

      <section className="section section--light">
        <div className="container about-intro">
          <RichText text={c.body} paragraphClass="about-intro__text" />
        </div>
      </section>

      {c.team.length > 0 && (
        <section className="section section--mist" id="team">
          <div className="container">
            {c.teamLabel && <span className="section-label">{c.teamLabel}</span>}
            {c.teamHeading && <h2>{c.teamHeading}</h2>}

            <div className="team-list">
              {c.team.map((person, i) => (
                <Reveal as="article" className="team-member" key={i}>
                  <div className="team-member__profile">
                    <div className="team-member__photo">
                      {person.photo ? (
                        <img src={person.photo.url} alt={person.name} loading="lazy" onError={hidePhotoOnError} />
                      ) : (
                        <span className="team-member__initials" aria-hidden="true">
                          {initials(person.name)}
                        </span>
                      )}
                    </div>
                    <h3 className="team-member__name">{person.name}</h3>
                    {person.role && <p className="team-member__role mono">{person.role}</p>}
                  </div>

                  {(person.messageHeading || person.message) && (
                    <div className="team-member__message">
                      {person.messageHeading && <h4 className="section-label">{person.messageHeading}</h4>}
                      <RichText text={person.message} paragraphClass="project-copy" listClass="privacy-policy__list" />
                      {person.signoff && <p className="team-member__signoff mono">{person.signoff}</p>}
                    </div>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <QuoteCTA />
    </>
  )
}

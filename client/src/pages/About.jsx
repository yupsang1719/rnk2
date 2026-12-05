import { useEffect } from 'react'
import QuoteCTA from '../components/QuoteCTA'
import { useContent } from '../SiteData'
import { RichText } from '../content/text'
import TeamMember from '../components/TeamMember'

const DEFAULT_TITLE = document.title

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
        <section className="section section--mist team-section" id="team">
          <div className="container">
            {c.teamLabel && <span className="section-label">{c.teamLabel}</span>}
            {c.teamHeading && <h2>{c.teamHeading}</h2>}

            <div className="team-list">
              {c.team.map((person, i) => (
                <TeamMember person={person} index={i} key={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <QuoteCTA />
    </>
  )
}

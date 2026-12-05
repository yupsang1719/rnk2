import { useContent, yearsSince } from '../SiteData'
import StatCounter from './StatCounter'
import { IconShield } from './icons'

export default function TrackRecord() {
  const { settings, c } = useContent('trackRecord')
  const years = yearsSince(settings.establishedYear)

  // Each figure comes from Company details; anything without one is hidden.
  const items = [
    { value: years && `${years} ${c.yearsUnit}`, label: c.yearsLabel },
    { value: settings.projectsCompleted, label: c.projectsLabel },
    { value: settings.guaranteeYears && `${settings.guaranteeYears} ${c.guaranteeUnit}`, label: c.guaranteeLabel },
    { value: settings.fullyInsured && c.insuredValue, label: c.insuredLabel, badge: true }
  ].filter((item) => item.value)

  if (items.length === 0) return null

  return (
    <section className="section section--dark track-record-band">
      <div className="grain-overlay" aria-hidden="true" />
      <div className="container">
        {c.label && (
<span className="section-label">{c.label}</span>
        )}
        {c.heading && <h2>{c.heading}</h2>}

        <div className="track-record">
          {items.map((item, i) => (
            <div className={`track-record__item${item.badge ? ' track-record__item--badge' : ''}`} key={i}>
              {item.badge ? (
                <span className="track-record__badge">
                  <IconShield className="track-record__shield" aria-hidden="true" />
                  {item.value}
                </span>
              ) : (
                <StatCounter className="track-record__value" value={item.value} />
              )}
              <span className="track-record__label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

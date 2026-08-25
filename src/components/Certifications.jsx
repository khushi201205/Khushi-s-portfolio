import { Cloud, Briefcase, Award } from 'lucide-react'
import { useReveal } from '../hooks/useReveal.js'
import { certifications } from '../data.js'

const iconMap = { aws: Cloud, intern: Briefcase, badge: Award }

export default function Certifications() {
  const { ref, inView } = useReveal()

  return (
    <section id="certifications">
      <div className="wrap">
        <div className="eyebrow">
          <span className="tab">certifications.jsx</span>
          <span className="rule"></span>
        </div>
        <h2 className="section-title">
          Achievements &amp; <em>certifications</em>
        </h2>
        <p className="section-sub">
          Credentials that back up the skills — from cloud fundamentals to full stack development.
        </p>

        <div ref={ref} className={`cert-grid reveal-stagger ${inView ? 'in' : ''}`}>
          {certifications.map((c) => {
            const Icon = iconMap[c.icon] || Award
            return (
              <div className="cert-card glass" key={c.title}>
                <div className="icon">
                  <Icon size={21} />
                </div>
                <h4>{c.title}</h4>
                <p>{c.issuer}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

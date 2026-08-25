import { Github, Linkedin, Code2, ArrowUpRight } from 'lucide-react'
import { useReveal } from '../hooks/useReveal.js'
import { codingProfiles } from '../data.js'

const iconMap = { github: Github, linkedin: Linkedin, leetcode: Code2 }

export default function CodingProfiles() {
  const { ref, inView } = useReveal()

  return (
    <section id="profiles" style={{ background: 'var(--bg-alt)' }}>
      <div className="wrap">
        <div className="eyebrow">
          <span className="tab">profiles.jsx</span>
          <span className="rule"></span>
        </div>
        <h2 className="section-title">
          Find me <em>online</em>
        </h2>
        <p className="section-sub">
          Where to see my code, my problem-solving, and my professional history.
        </p>

        <div ref={ref} className={`profile-grid reveal-stagger ${inView ? 'in' : ''}`}>
          {codingProfiles.map((p) => {
            const Icon = iconMap[p.icon] || Code2
            return (
              <a
                className="profile-card glass"
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                key={p.name}
              >
                <div className="icon">
                  <Icon size={22} />
                </div>
                <div>
                  <h4>{p.name}</h4>
                  <span>{p.handle}</span>
                </div>
                <div className="arrow">
                  <ArrowUpRight size={16} />
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

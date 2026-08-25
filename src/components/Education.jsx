import { GraduationCap } from 'lucide-react'
import { useReveal } from '../hooks/useReveal.js'
import { education } from '../data.js'

export default function Education() {
  const { ref, inView } = useReveal()

  return (
    <section id="education" style={{ background: 'var(--bg-alt)' }}>
      <div className="wrap">
        <div className="eyebrow">
          <span className="tab">education.jsx</span>
          <span className="rule"></span>
        </div>
        <h2 className="section-title">
          My <em>education</em>
        </h2>
        <p className="section-sub">
          Formal grounding in computer science, with coursework that shapes how I approach problems.
        </p>

        <div ref={ref} className={`edu-card glass reveal ${inView ? 'in' : ''}`}>
          <div className="edu-icon">
            <GraduationCap size={26} />
          </div>
          <div>
            <h3>{education.degree}</h3>
            <div className="period">{education.period}</div>
            <div className="coursework">
              {education.coursework.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

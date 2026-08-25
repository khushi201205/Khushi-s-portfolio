import { useReveal } from '../hooks/useReveal.js'
import { aboutPoints, stats } from '../data.js'

export default function About() {
  const photo = useReveal()
  const text = useReveal()

  return (
    <section id="about">
      <div className="wrap">
        <div className="eyebrow">
          <span className="tab">about.jsx</span>
          <span className="rule"></span>
        </div>
        <h2 className="section-title">
          Who I <em>am</em>
        </h2>
        <p className="section-sub">
          A little about my background, how I think, and what I care about as a developer.
        </p>

        <div className="about-grid">
          <div ref={photo.ref} className={`reveal ${photo.inView ? 'in' : ''}`}>
            <div className="about-photo">
              <div className="about-photo-inner">
                <span className="initials">KG</span>
                <div className="about-photo-tag">
                  <b>●</b> Open to Full-Time &amp; Internship roles
                </div>
              </div>
            </div>
            <div className="about-stats">
              {stats.map((s) => (
                <div className="stat glass" key={s.label}>
                  <div className="num">{s.num}</div>
                  <div className="lbl">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div ref={text.ref} className={`reveal ${text.inView ? 'in' : ''}`}>
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '16px',
                fontWeight: 300,
                maxWidth: 560,
                marginBottom: 8,
              }}
            >
              I'm a Computer Science student with a strong foundation in Java and object-oriented
              programming, and a genuine curiosity for how well-built software comes together —
              from the database up to the interface.
            </p>
            <ul className="about-list">
              {aboutPoints.map((p) => (
                <li key={p.bold}>
                  <b>{p.bold}</b> {p.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

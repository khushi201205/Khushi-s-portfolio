import { Github, ArrowUpRight } from 'lucide-react'
import { useReveal } from '../hooks/useReveal.js'
import { projects } from '../data.js'

export default function Projects() {
  const { ref, inView } = useReveal()

  return (
    <section id="projects">
      <div className="wrap">
        <div className="eyebrow">
          <span className="tab">projects.jsx</span>
          <span className="rule"></span>
        </div>
        <h2 className="section-title">
          Things I've <em>built</em>
        </h2>
        <p className="section-sub">
          A mix of full stack, frontend, and Java-based projects — from interfaces to core logic.
        </p>

        <div ref={ref} className={`project-grid reveal-stagger ${inView ? 'in' : ''}`}>
          {projects.map((p) => (
            <div className="project-card glass" key={p.title}>
              <div className={`project-thumb ${p.thumb}`}>
                <span>{p.tag}</span>
                <div className="glyph">{p.glyph}</div>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="project-tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-actions">
                  <a href={p.github} className="btn btn-ghost btn-sm">
                    <Github size={15} /> GitHub
                  </a>
                  <a href={p.demo} className="btn btn-ghost btn-sm">
                    Live Demo <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

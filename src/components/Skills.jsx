import {
  Coffee,
  FileCode2,
  Database,
  Code2,
  Palette,
  Workflow,
  Boxes,
  Layers,
  Cpu,
  Network,
  Atom,
  Leaf,
  GitBranch,
  Github,
  Terminal,
  Server,
} from 'lucide-react'
import { useReveal } from '../hooks/useReveal.js'
import { skillGroups } from '../data.js'

const iconMap = {
  Java: Coffee,
  JavaScript: FileCode2,
  SQL: Database,
  HTML5: Code2,
  CSS3: Palette,
  'Data Structures & Algorithms': Workflow,
  'Object-Oriented Programming': Boxes,
  DBMS: Layers,
  'Operating Systems': Cpu,
  'Computer Networks': Network,
  React: Atom,
  'Spring Boot': Leaf,
  Git: GitBranch,
  GitHub: Github,
  'VS Code': Terminal,
  MySQL: Server,
}

function SkillGrid({ items }) {
  const { ref, inView } = useReveal()
  return (
    <div ref={ref} className={`skill-grid reveal-stagger ${inView ? 'in' : ''}`}>
      {items.map((name) => {
        const Icon = iconMap[name] || Code2
        return (
          <div className="skill-card glass" key={name}>
            <div className="icon">
              <Icon size={19} />
            </div>
            <div className="name">{name}</div>
          </div>
        )
      })}
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="skills-section" style={{ background: 'var(--bg-alt)' }}>
      <div className="wrap">
        <div className="eyebrow">
          <span className="tab">skills.jsx</span>
          <span className="rule"></span>
        </div>
        <h2 className="section-title">
          What I <em>work with</em>
        </h2>
        <p className="section-sub">
          The languages, fundamentals, and tools I use to design, build, and ship software.
        </p>

        <div className="skills-groups">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <div className="skill-group-label">
                <span className="n">{group.index}</span> {group.label}
              </div>
              <SkillGrid items={group.items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

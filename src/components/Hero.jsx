import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data.js'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div>
          <div className="hero-terminal">
            khushi@dev-machine ~ % <span className="cursor-blink"></span>
          </div>

          <h1>
            Hi, I'm <span className="name">{profile.name}</span> <span className="wave">👋</span>
          </h1>

          <div className="hero-role">{profile.role}</div>

          <p className="hero-desc">{profile.tagline}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a href={profile.resumeUrl} download className="btn btn-ghost">
              Download Resume
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact Me
            </a>
          </div>

          <div className="hero-socials">
            <a className="social-btn" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={19} />
            </a>
            <a className="social-btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a className="social-btn" href={`mailto:${profile.email}`} aria-label="Email">
              <Mail size={19} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="code-card glass">
            <div className="code-card-head">
              <span></span>
              <span></span>
              <span></span>
              <b>developer.js</b>
            </div>
            <div className="code-card-body">
              <div><span className="ln">01</span><span className="kw">const</span> <span className="plain">developer</span> <span className="plain">=</span> {'{'}</div>
              <div><span className="ln">02</span>&nbsp;&nbsp;name: <span className="str">'Khushi Gupta'</span>,</div>
              <div><span className="ln">03</span>&nbsp;&nbsp;role: <span className="str">'Full Stack Developer'</span>,</div>
              <div><span className="ln">04</span>&nbsp;&nbsp;stack: [<span className="str">'Java'</span>, <span className="str">'React'</span>,</div>
              <div><span className="ln">05</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="str">'Spring Boot'</span>, <span className="str">'SQL'</span>],</div>
              <div><span className="ln">06</span>&nbsp;&nbsp;<span className="fn">solve</span>: (problem) =&gt; {'{'}</div>
              <div><span className="ln">07</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="kw">return</span> <span className="plain">elegant_solution;</span></div>
              <div><span className="ln">08</span>&nbsp;&nbsp;{'}'},</div>
              <div><span className="ln">09</span>&nbsp;&nbsp;<span className="cls">available</span>: <span className="plain">true,</span></div>
              <div><span className="ln">10</span>{'}'};</div>
              <div><span className="ln">11</span></div>
              <div><span className="ln">12</span><span className="cmt">// always learning, always building</span></div>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-cue">
        <span>scroll</span>
        <span className="line"></span>
      </div>
    </section>
  )
}

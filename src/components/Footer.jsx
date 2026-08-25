import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data.js'

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <p>© 2026 {profile.name}. Built with React.</p>
        <div className="footer-socials">
          <a className="social-btn" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={16} />
          </a>
          <a className="social-btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin size={15} />
          </a>
          <a className="social-btn" href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}

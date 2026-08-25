import { useEffect, useState } from 'react'
import { navItems, profile } from '../data.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter(Boolean)

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )

    sections.forEach((s) => spy.observe(s))
    return () => spy.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={scrolled ? 'scrolled' : ''}>
        <div className="wrap">
          <nav>
            <a href="#home" className="logo">
              <span className="dot"></span>khushi<b>.dev</b>
            </a>

            <div className="nav-links">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={active === item.href.slice(1) ? 'active' : ''}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="nav-cta">
              <a href="#contact" className="btn btn-ghost btn-sm">
                Let's talk
              </a>
              <button
                className={`hamburger ${menuOpen ? 'open' : ''}`}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((o) => !o)}
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      <div className={`scrim ${menuOpen ? 'open' : ''}`} onClick={closeMenu}></div>
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>
            {item.label === 'certs' ? 'certifications' : item.label}
          </a>
        ))}
      </div>
    </>
  )
}

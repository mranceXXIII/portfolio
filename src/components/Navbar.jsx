import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

const LINKS = [
  { href: '#stats', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#ai-development', label: 'AI-Assisted Dev' },
  { href: '#tech', label: 'Tech Stack' },
  { href: '#projects', label: 'Projects' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#contact', label: 'Contact' },
]

// Stable across renders so the scrollspy effect only binds once.
const SECTION_IDS = LINKS.map((l) => l.href.slice(1))

function currentTheme() {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

/**
 * Scrollspy: highlights the nav link of the section currently in view.
 * A rAF-throttled scroll check picks the last section whose top has
 * crossed the upper third of the viewport; near the page bottom the last
 * link (Contact) wins.
 */
function useScrollSpy(ids) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = ids
      .map((id) => ({ id, el: document.getElementById(id) }))
      .filter((s) => s.el)
    if (sections.length === 0) return undefined

    let ticking = false
    const update = () => {
      ticking = false
      const marker = window.scrollY + window.innerHeight * 0.35
      let currentId = sections[0].id
      for (const s of sections) {
        if (s.el.offsetTop <= marker) currentId = s.id
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      if (atBottom) currentId = sections[sections.length - 1].id
      setActive(currentId)
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids])

  return active
}

export default function Navbar() {
  const [theme, setTheme] = useState(currentTheme)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useScrollSpy(SECTION_IDS)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* private mode — theme still applies for this visit */
    }
  }, [theme])

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="nav-logo">
          MJ<span>RANCE</span>
        </a>
        <ul className="nav-links">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={active === l.href.slice(1) ? 'active' : ''}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          <a
            className="nav-cta"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="https://cdn.simpleicons.org/github/ffffff"
              alt=""
              width="16"
              height="16"
            />
            GitHub
          </a>
          <button
            type="button"
            className="nav-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>
      <div className={`nav-menu ${menuOpen ? 'open' : ''}`}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  )
}

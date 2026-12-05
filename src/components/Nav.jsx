import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data'
import GithubIcon from './GithubIcon'

export default function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="nav-wrap">
      <nav className="nav" aria-label="Main">
        <a className="brand" href="#home">
          <span className="brand-tile" aria-hidden="true">R.</span>
          <span className="brand-name mono">{profile.first}<br /><b>{profile.last}</b></span>
        </a>

        <div className="nav-links mono">
          {navLinks.map((l, i) => (
            <a key={l.href} className={`nav-link${i === 0 ? ' is-active' : ''}`} href={l.href}>{l.label}</a>
          ))}
        </div>

        <div className="nav-actions">
          <a className="icon-btn" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="My GitHub profile">
            <GithubIcon />
          </a>
          <a className="btn nav-contact" href="#contact">
            Contact <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="menu-btn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>

        {open && (
          <div id="mobile-menu" className="menu-panel mono">
            {navLinks.map((l) => (
              <a key={l.href} className="nav-link" href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}

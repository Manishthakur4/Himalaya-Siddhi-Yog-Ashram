import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const links = [
  { label: 'Home',     href: '#home' },
  { label: 'About',   href: '#about' },
  { label: 'Rooms',   href: '#rooms' },
  { label: 'Services',href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const navigate  = useNavigate()
  const location  = useLocation()
  const isHome    = location.pathname === '/'

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleNav = (href) => {
    setMenuOpen(false)
    if (isHome) {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/' + href)  // navigate home then jump to section
    }
  }

  return (
    <>
      <nav className={`navbar ${scrolled || !isHome ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <div className="nav-logo" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
            <span className="logo-om">ॐ</span>
            <div className="logo-text">
              <span className="logo-main">Himalaya Siddhi</span>
              <span className="logo-sub">Yog Ashram</span>
            </div>
          </div>

          <ul className="nav-links">
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} onClick={e => { e.preventDefault(); handleNav(l.href) }}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a href="#contact" className="nav-cta"
            onClick={e => { e.preventDefault(); handleNav('#contact') }}>
            Book Now
          </a>

          <button className="hamburger" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <button className="mobile-menu-close" onClick={() => setMenuOpen(false)}>✕</button>
        {links.map(l => (
          <a key={l.href} href={l.href}
            onClick={e => { e.preventDefault(); handleNav(l.href) }}>
            {l.label}
          </a>
        ))}
        <a href="#contact" className="btn-primary"
          onClick={e => { e.preventDefault(); handleNav('#contact') }}>
          Book Now
        </a>
      </div>
    </>
  )
}

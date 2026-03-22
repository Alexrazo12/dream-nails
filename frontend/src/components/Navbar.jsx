import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { to: '/', label: 'Inicio' },
    { to: '/galeria', label: 'Galería' },
    { to: '/agendar', label: 'Agendar' },
  ]

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '20px 40px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled ? 'rgba(8,8,8,0.97)' : 'linear-gradient(to bottom,rgba(8,8,8,0.9),transparent)',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : 'none',
      transition: 'all 0.4s ease',
    }}>
      <Link to="/" style={{
        fontFamily: "'Bebas Neue', sans-serif", fontSize: 24,
        letterSpacing: 8, color: 'var(--gold)',
      }}>
        DREAM <span style={{ color: 'var(--cream)', fontSize: 14, letterSpacing: 4, fontFamily:"'Cormorant Garamond', serif", fontWeight: 300 }}>ESTUDIO DE UÑAS</span>
      </Link>

      {/* Desktop links */}
      <ul style={{ display: 'flex', gap: 36, listStyle: 'none' }} className="desktop-nav">
        {links.map(l => (
          <li key={l.to}>
            <Link to={l.to} style={{
              fontSize: 12, fontWeight: 300, letterSpacing: 4,
              textTransform: 'uppercase', opacity: location.pathname === l.to ? 1 : 0.6,
              color: location.pathname === l.to ? 'var(--gold)' : 'var(--cream)',
              transition: 'all 0.3s', borderBottom: location.pathname === l.to ? '1px solid var(--gold)' : 'none',
              paddingBottom: 2,
            }}>{l.label}</Link>
          </li>
        ))}
      </ul>

      <Link to="/agendar" className="btn-gold" style={{ padding: '10px 24px' }}>
        Agenda tu cita
      </Link>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: 'none', background: 'none', border: 'none',
          color: 'var(--cream)', fontSize: 24, cursor: 'pointer',
        }}
        className="hamburger"
      >☰</button>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', inset: 0, background: 'var(--black)',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', gap: 40, zIndex: 200,
        }}>
          <button onClick={() => setMenuOpen(false)} style={{
            position: 'absolute', top: 24, right: 24,
            background: 'none', border: 'none', color: 'var(--cream)', fontSize: 28,
          }}>✕</button>
          {links.map(l => (
            <Link key={l.to} to={l.to} onClick={() => setMenuOpen(false)} style={{
              fontFamily: "'Playfair Display', serif", fontSize: 36,
              color: location.pathname === l.to ? 'var(--gold)' : 'var(--cream)',
            }}>{l.label}</Link>
          ))}
          <Link to="/agendar" onClick={() => setMenuOpen(false)} className="btn-gold">Agenda tu cita</Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
          nav a.btn-gold { display: none; }
        }
      `}</style>
    </nav>
  )
}

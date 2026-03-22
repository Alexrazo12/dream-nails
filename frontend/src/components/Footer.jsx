import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--black)', borderTop: '1px solid var(--border)' }}>
      {/* Contact strip */}
      <div style={{
        padding: '48px 40px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 32,
        borderBottom: '1px solid var(--border)',
      }}>
        {[
          { label: 'Teléfono', value: '444 419 1494', href: 'tel:4444191494' },
          { label: 'WhatsApp', value: 'Escríbenos', href: 'https://wa.me/524444191494' },
          { label: 'Instagram', value: '@dream_slp', href: 'https://instagram.com/dream_slp' },
          { label: 'TikTok', value: '@dream_slpnails', href: 'https://tiktok.com/@dream_slpnails' },
          { label: 'Ubicación', value: 'San Luis Potosí, SLP', href: null },
          { label: 'Horario', value: 'Lun–Sáb 10:00–19:00', href: null },
        ].map(item => (
          <div key={item.label}>
            <p style={{ fontSize: 10, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--gold-dim)', marginBottom: 6 }}>
              {item.label}
            </p>
            {item.href
              ? <a href={item.href} target="_blank" rel="noreferrer"
                  style={{ fontSize: 16, fontWeight: 300, color: 'var(--cream)', transition: 'color 0.3s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--gold)'}
                  onMouseLeave={e => e.target.style.color = 'var(--cream)'}
                >{item.value}</a>
              : <p style={{ fontSize: 16, fontWeight: 300, color: 'var(--muted)' }}>{item.value}</p>
            }
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div style={{
        padding: '24px 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 16,
      }}>
        <div style={{ display:'flex', flexDirection:'column', gap: 2 }}>
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: 8, color: 'var(--gold)' }}>
            DREAM
          </span>
          <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize: 10, letterSpacing: 4, textTransform:'uppercase', color:'var(--muted)' }}>Estudio de Uñas</span>
        </div>
        <span style={{ fontSize: 12, letterSpacing: 2, color: 'rgba(245,240,232,0.25)' }}>
          © {new Date().getFullYear()} Dream Estudio de Uñas · San Luis Potosí
        </span>
        <Link to="/admin/login" style={{
          fontSize: 10, letterSpacing: 3, textTransform: 'uppercase',
          color: 'rgba(245,240,232,0.2)', transition: 'color 0.3s',
        }}
          onMouseEnter={e => e.target.style.color = 'var(--gold-dim)'}
          onMouseLeave={e => e.target.style.color = 'rgba(245,240,232,0.2)'}
        >Admin</Link>
      </div>
    </footer>
  )
}

import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { to: '/admin',           label: 'Dashboard',  icon: '▦' },
  { to: '/admin/citas',     label: 'Citas',       icon: '📅' },
  { to: '/admin/galeria',   label: 'Galería',     icon: '🖼' },
  { to: '/admin/servicios', label: 'Servicios',   icon: '💅' },
]

export default function AdminLayout({ children, title }) {
  const { admin, logout } = useAuth()
  const location = useLocation()

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--black)' }}>
      {/* Sidebar */}
      <aside style={{
        width: 240, background: 'var(--off-black)', borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column', position: 'fixed', top: 0, bottom: 0,
        padding: '32px 0',
      }}>
        <div style={{ padding: '0 24px 32px', borderBottom: '1px solid var(--border)' }}>
          <Link to="/" style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:20, letterSpacing:8, color:'var(--gold)' }}>
            DREAM
          </Link>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:10, letterSpacing:3, textTransform:'uppercase', color:'var(--gold-dim)', marginTop:2 }}>Estudio de Uñas</p>
          <p style={{ fontSize:9, letterSpacing:3, textTransform:'uppercase', color:'var(--muted)', marginTop:2 }}>Panel Admin</p>
        </div>

        <nav style={{ flex:1, padding:'24px 0' }}>
          {navItems.map(item => {
            const active = location.pathname === item.to
            return (
              <Link key={item.to} to={item.to} style={{
                display:'flex', alignItems:'center', gap:12,
                padding:'12px 24px', fontSize:13, letterSpacing:2,
                textTransform:'uppercase', fontWeight:300,
                color: active ? 'var(--gold)' : 'var(--muted)',
                background: active ? 'rgba(201,169,110,0.08)' : 'transparent',
                borderLeft: active ? '2px solid var(--gold)' : '2px solid transparent',
                transition:'all 0.2s',
              }}>
                <span style={{ fontSize:16 }}>{item.icon}</span>
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div style={{ padding:'24px', borderTop:'1px solid var(--border)' }}>
          <p style={{ fontSize:12, color:'var(--muted)', marginBottom:12 }}>{admin?.nombre}</p>
          <button onClick={logout} className="btn-ghost" style={{ fontSize:11, padding:'8px 16px', width:'100%', justifyContent:'center' }}>
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ marginLeft:240, flex:1, padding:'40px 48px', overflowY:'auto' }}>
        {title && (
          <h1 className="display" style={{ fontSize:36, fontWeight:700, marginBottom:36, letterSpacing:-0.5 }}>
            {title}
          </h1>
        )}
        {children}
      </main>
    </div>
  )
}

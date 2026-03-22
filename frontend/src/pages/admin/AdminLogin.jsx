import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'

export default function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      await login(form.email, form.password)
      navigate('/admin')
    } catch {
      toast.error('Credenciales incorrectas')
    } finally { setLoading(false) }
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--black)',
      backgroundImage: 'radial-gradient(ellipse 50% 60% at 50% 50%, rgba(201,169,110,0.05) 0%, transparent 70%)',
    }}>
      <div style={{ width: '100%', maxWidth: 420, padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize: 36, letterSpacing: 12, color: 'var(--gold)', marginBottom: 4 }}>
            DREAM
          </h1>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize: 13, letterSpacing: 4, textTransform:'uppercase', color: 'var(--muted)', marginBottom: 4 }}>
            Estudio de Uñas
          </p>
          <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(245,240,232,0.2)' }}>
            Panel Administrativo
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{
          background: 'var(--card)', padding: 40,
          border: '1px solid var(--border)',
          display: 'flex', flexDirection: 'column', gap: 24,
        }}>
          <div className="field">
            <label className="field-label">Email</label>
            <input type="email" className="field-input" placeholder="admin@dream.com"
              value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required />
          </div>
          <div className="field">
            <label className="field-label">Contraseña</label>
            <input type="password" className="field-input" placeholder="••••••••"
              value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} required />
          </div>
          <button type="submit" className="btn-gold" disabled={loading} style={{ opacity: loading ? 0.6 : 1, width: '100%', justifyContent: 'center' }}>
            {loading ? 'Entrando...' : 'Ingresar'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 24, fontSize: 11, letterSpacing: 2, color: 'rgba(245,240,232,0.2)' }}>
          Usuario por defecto: admin@dream.com / admin123
        </p>
      </div>
    </div>
  )
}

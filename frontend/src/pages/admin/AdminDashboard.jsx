import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AdminLayout from '../../components/AdminLayout'
import api from '../../api'

export default function AdminDashboard() {
  const [citas, setCitas] = useState([])
  const [servicios, setServicios] = useState([])
  const [fotos, setFotos] = useState([])

  useEffect(() => {
    api.get('/citas').then(r => setCitas(r.data)).catch(() => {})
    api.get('/servicios').then(r => setServicios(r.data)).catch(() => {})
    api.get('/galeria').then(r => setFotos(r.data)).catch(() => {})
  }, [])

  const hoy = new Date().toISOString().split('T')[0]
  const citasHoy     = citas.filter(c => c.fecha?.split('T')[0] === hoy)
  const pendientes   = citas.filter(c => c.estado === 'pendiente')
  const confirmadas  = citas.filter(c => c.estado === 'confirmada')

  const stats = [
    { label:'Citas hoy',     value: citasHoy.length,    color:'var(--gold)' },
    { label:'Pendientes',    value: pendientes.length,  color:'#f0c070' },
    { label:'Confirmadas',   value: confirmadas.length, color:'#6db47a' },
    { label:'Fotos galería', value: fotos.length,       color:'var(--lilac)' },
  ]

  const proximasCitas = citas
    .filter(c => c.fecha >= hoy && c.estado !== 'cancelada')
    .slice(0, 8)

  return (
    <AdminLayout title="Dashboard">
      {/* Stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:2, marginBottom:48 }}>
        {stats.map(s => (
          <div key={s.label} style={{ background:'var(--card)', padding:'28px 24px', borderTop:`2px solid ${s.color}` }}>
            <p style={{ fontSize:10, letterSpacing:4, textTransform:'uppercase', color:'var(--muted)', marginBottom:12 }}>{s.label}</p>
            <p style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:48, color:s.color, lineHeight:1 }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Próximas citas */}
      <div style={{ marginBottom:48 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
          <h2 className="display" style={{ fontSize:24, fontWeight:700 }}>Próximas citas</h2>
          <Link to="/admin/citas" style={{ fontSize:12, letterSpacing:3, textTransform:'uppercase', color:'var(--gold)' }}>Ver todas →</Link>
        </div>
        <div style={{ border:'1px solid var(--border)' }}>
          {proximasCitas.length === 0 ? (
            <div style={{ padding:40, textAlign:'center', color:'var(--muted)', fontSize:15 }}>No hay citas próximas</div>
          ) : proximasCitas.map((c, i) => (
            <div key={c.id} style={{
              display:'grid', gridTemplateColumns:'100px 1fr 1fr 1fr 120px',
              gap:16, alignItems:'center', padding:'16px 20px',
              borderBottom: i < proximasCitas.length-1 ? '1px solid var(--border)' : 'none',
              transition:'background 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background='var(--deep)'}
              onMouseLeave={e => e.currentTarget.style.background='transparent'}
            >
              <div>
                <p style={{ fontSize:11, letterSpacing:3, textTransform:'uppercase', color:'var(--gold)', marginBottom:2 }}>{c.hora?.slice(0,5)} hrs</p>
                <p style={{ fontSize:12, color:'var(--muted)' }}>{new Date(c.fecha+'T12:00:00').toLocaleDateString('es-MX',{day:'2-digit',month:'short'})}</p>
              </div>
              <div>
                <p style={{ fontSize:15, fontWeight:400 }}>{c.nombre_cliente}</p>
                <p style={{ fontSize:12, color:'var(--muted)' }}>{c.telefono}</p>
              </div>
              <p style={{ fontSize:13, color:'var(--muted)' }}>{c.servicio_nombre || '—'}</p>
              <p style={{ fontSize:12, color:'var(--muted)', fontStyle:'italic' }}>{c.notas?.slice(0,40) || '—'}</p>
              <span className={`badge badge-${c.estado === 'pendiente' ? 'pending' : c.estado === 'confirmada' ? 'confirmed' : c.estado === 'completada' ? 'done' : 'canceled'}`}>
                {c.estado}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick links */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:2 }}>
        {[
          { to:'/admin/citas',     label:'Gestionar Citas',    icon:'📅', desc:'Ver, confirmar y cancelar citas' },
          { to:'/admin/galeria',   label:'Subir Fotos',        icon:'🖼', desc:'Agregar o eliminar imágenes de la galería' },
          { to:'/admin/servicios', label:'Editar Servicios',   icon:'💅', desc:'Precios, nombres y descripciones' },
        ].map(item => (
          <Link key={item.to} to={item.to} style={{
            background:'var(--card)', padding:'28px 24px', border:'1px solid var(--border)',
            transition:'border-color 0.3s, background 0.3s', display:'block',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='var(--gold)'; e.currentTarget.style.background='var(--deep)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.background='var(--card)' }}
          >
            <p style={{ fontSize:28, marginBottom:12 }}>{item.icon}</p>
            <p style={{ fontSize:16, fontWeight:500, marginBottom:6 }}>{item.label}</p>
            <p style={{ fontSize:13, color:'var(--muted)', fontWeight:300 }}>{item.desc}</p>
          </Link>
        ))}
      </div>
    </AdminLayout>
  )
}

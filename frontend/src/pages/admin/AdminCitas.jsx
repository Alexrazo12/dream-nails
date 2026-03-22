import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import AdminLayout from '../../components/AdminLayout'
import api from '../../api'

const ESTADOS = ['todas','pendiente','confirmada','completada','cancelada']
const BADGE = { pendiente:'pending', confirmada:'confirmed', completada:'done', cancelada:'canceled' }

export default function AdminCitas() {
  const [citas, setCitas] = useState([])
  const [filtro, setFiltro] = useState('todas')
  const [loading, setLoading] = useState(true)
  const [fechaFiltro, setFechaFiltro] = useState('')

  const fetchCitas = () => {
    setLoading(true)
    const params = new URLSearchParams()
    if (filtro !== 'todas') params.set('estado', filtro)
    if (fechaFiltro) params.set('fecha', fechaFiltro)
    api.get(`/citas?${params}`)
      .then(r => setCitas(r.data))
      .catch(() => toast.error('Error al cargar citas'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchCitas() }, [filtro, fechaFiltro])

  const cambiarEstado = async (id, estado) => {
    try {
      await api.patch(`/citas/${id}/estado`, { estado })
      toast.success('Estado actualizado')
      fetchCitas()
    } catch { toast.error('Error al actualizar') }
  }

  const eliminar = async id => {
    if (!confirm('¿Eliminar esta cita?')) return
    try {
      await api.delete(`/citas/${id}`)
      toast.success('Cita eliminada')
      fetchCitas()
    } catch { toast.error('Error al eliminar') }
  }

  return (
    <AdminLayout title="Gestión de Citas">
      {/* Filters */}
      <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:32, alignItems:'center' }}>
        {ESTADOS.map(e => (
          <button key={e} onClick={() => setFiltro(e)} style={{
            fontFamily:"'Cormorant Garamond',serif", fontSize:12, letterSpacing:3,
            textTransform:'uppercase', padding:'8px 16px', border:'1px solid',
            borderColor: filtro===e ? 'var(--gold)' : 'var(--border)',
            background: filtro===e ? 'var(--gold)' : 'transparent',
            color: filtro===e ? 'var(--black)' : 'var(--muted)', cursor:'pointer',
          }}>{e}</button>
        ))}
        <input type="date" value={fechaFiltro} onChange={e => setFechaFiltro(e.target.value)}
          className="field-input" style={{ maxWidth:180, padding:'8px 0', marginLeft:8 }} />
        {fechaFiltro && <button onClick={() => setFechaFiltro('')} style={{ background:'none', border:'none', color:'var(--muted)', cursor:'pointer', fontSize:18 }}>✕</button>}
      </div>

      {loading ? (
        <div style={{ padding:80, textAlign:'center', color:'var(--gold)', letterSpacing:4 }}>Cargando...</div>
      ) : citas.length === 0 ? (
        <div style={{ padding:80, textAlign:'center', color:'var(--muted)' }}>No hay citas con ese filtro</div>
      ) : (
        <div style={{ border:'1px solid var(--border)' }}>
          {/* Header */}
          <div style={{
            display:'grid', gridTemplateColumns:'120px 1fr 1fr 1fr 130px 180px',
            gap:12, padding:'12px 20px', borderBottom:'1px solid var(--border)',
            background:'var(--deep)',
          }}>
            {['Fecha / Hora','Cliente','Servicio','Notas','Estado','Acciones'].map(h => (
              <p key={h} style={{ fontSize:9, letterSpacing:4, textTransform:'uppercase', color:'var(--gold-dim)' }}>{h}</p>
            ))}
          </div>

          {citas.map((c, i) => (
            <div key={c.id} style={{
              display:'grid', gridTemplateColumns:'120px 1fr 1fr 1fr 130px 180px',
              gap:12, alignItems:'center', padding:'16px 20px',
              borderBottom: i < citas.length-1 ? '1px solid var(--border)' : 'none',
              transition:'background 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background='var(--deep)'}
              onMouseLeave={e => e.currentTarget.style.background='transparent'}
            >
              <div>
                <p style={{ fontSize:13, color:'var(--gold)' }}>{c.hora?.slice(0,5)}</p>
                <p style={{ fontSize:11, color:'var(--muted)' }}>
                  {new Date(c.fecha+'T12:00:00').toLocaleDateString('es-MX',{weekday:'short',day:'2-digit',month:'short'})}
                </p>
              </div>
              <div>
                <p style={{ fontSize:14 }}>{c.nombre_cliente}</p>
                <p style={{ fontSize:12, color:'var(--muted)' }}>{c.telefono}</p>
                {c.email && <p style={{ fontSize:11, color:'var(--muted)' }}>{c.email}</p>}
              </div>
              <p style={{ fontSize:13, color:'var(--muted)' }}>{c.servicio_nombre || '—'}</p>
              <p style={{ fontSize:12, color:'var(--muted)', fontStyle:'italic' }}>{c.notas?.slice(0,50) || '—'}</p>
              <span className={`badge badge-${BADGE[c.estado]}`}>{c.estado}</span>
              <div style={{ display:'flex', gap:4, flexWrap:'wrap' }}>
                {c.estado === 'pendiente' && (
                  <button className="btn-ghost" style={{ fontSize:9, padding:'5px 10px', letterSpacing:2 }}
                    onClick={() => cambiarEstado(c.id, 'confirmada')}>Confirmar</button>
                )}
                {c.estado === 'confirmada' && (
                  <button className="btn-ghost" style={{ fontSize:9, padding:'5px 10px', letterSpacing:2 }}
                    onClick={() => cambiarEstado(c.id, 'completada')}>Completar</button>
                )}
                {c.estado !== 'cancelada' && (
                  <button className="btn-danger" style={{ fontSize:9, padding:'5px 10px' }}
                    onClick={() => cambiarEstado(c.id, 'cancelada')}>Cancelar</button>
                )}
                <button onClick={() => eliminar(c.id)} style={{
                  background:'none', border:'none', color:'rgba(200,80,80,0.5)',
                  cursor:'pointer', fontSize:16, padding:'2px 6px',
                }} title="Eliminar">🗑</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  )
}

import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import AdminLayout from '../../components/AdminLayout'
import api from '../../api'

const emptyForm = { nombre:'', descripcion:'', precio_desde:'', duracion_min:60, orden:0 }

export default function AdminServicios() {
  const [servicios, setServicios] = useState([])
  const [editing, setEditing] = useState(null) // id or null
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(true)

  const fetchServicios = () => {
    api.get('/servicios').then(r => setServicios(r.data)).catch(() => {}).finally(() => setLoading(false))
  }
  useEffect(fetchServicios, [])

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const startEdit = s => {
    setEditing(s.id)
    setForm({ nombre:s.nombre, descripcion:s.descripcion, precio_desde:s.precio_desde, duracion_min:s.duracion_min, orden:s.orden })
  }

  const cancel = () => { setEditing(null); setForm(emptyForm) }

  const handleSave = async e => {
    e.preventDefault()
    try {
      if (editing) {
        await api.put(`/servicios/${editing}`, { ...form, activo: true })
        toast.success('Servicio actualizado')
      } else {
        await api.post('/servicios', form)
        toast.success('Servicio creado')
      }
      cancel(); fetchServicios()
    } catch (err) { toast.error(err.response?.data?.error || 'Error') }
  }

  const handleDelete = async id => {
    if (!confirm('¿Desactivar este servicio?')) return
    try { await api.delete(`/servicios/${id}`); toast.success('Servicio desactivado'); fetchServicios() }
    catch { toast.error('Error') }
  }

  return (
    <AdminLayout title="Servicios">
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1.5fr', gap:40, alignItems:'start' }}>

        {/* Form */}
        <div style={{ background:'var(--card)', padding:32, border:'1px solid var(--border)', position:'sticky', top:40 }}>
          <h3 className="display" style={{ fontSize:20, marginBottom:24 }}>
            {editing ? 'Editar servicio' : 'Nuevo servicio'}
          </h3>
          <form onSubmit={handleSave} style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <div className="field">
              <label className="field-label">Nombre *</label>
              <input name="nombre" className="field-input" placeholder="Ej: Uñas Acrílicas" value={form.nombre} onChange={handleChange} required />
            </div>
            <div className="field">
              <label className="field-label">Descripción</label>
              <textarea name="descripcion" className="field-textarea" placeholder="Descripción del servicio..." value={form.descripcion} onChange={handleChange} />
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
              <div className="field">
                <label className="field-label">Precio desde (MXN) *</label>
                <input name="precio_desde" type="number" className="field-input" placeholder="350" value={form.precio_desde} onChange={handleChange} required />
              </div>
              <div className="field">
                <label className="field-label">Duración (min)</label>
                <input name="duracion_min" type="number" className="field-input" placeholder="60" value={form.duracion_min} onChange={handleChange} />
              </div>
            </div>
            <div className="field">
              <label className="field-label">Orden de aparición</label>
              <input name="orden" type="number" className="field-input" placeholder="1" value={form.orden} onChange={handleChange} />
            </div>
            <div style={{ display:'flex', gap:12, marginTop:8 }}>
              <button type="submit" className="btn-gold">{editing ? 'Guardar cambios' : 'Crear servicio'}</button>
              {editing && <button type="button" className="btn-ghost" onClick={cancel}>Cancelar</button>}
            </div>
          </form>
        </div>

        {/* List */}
        <div>
          {loading ? (
            <div style={{ padding:60, textAlign:'center', color:'var(--gold)', letterSpacing:4 }}>Cargando...</div>
          ) : (
            <div style={{ display:'flex', flexDirection:'column', gap:2 }}>
              {servicios.map((s, i) => (
                <div key={s.id} style={{
                  background: editing === s.id ? 'rgba(201,169,110,0.06)' : 'var(--card)',
                  border: `1px solid ${editing === s.id ? 'var(--gold-dim)' : 'var(--border)'}`,
                  padding:'24px 28px',
                  transition:'all 0.2s',
                }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:16 }}>
                    <div style={{ flex:1 }}>
                      <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:6 }}>
                        <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:28, color:'var(--border)', lineHeight:1 }}>
                          {String(i+1).padStart(2,'0')}
                        </span>
                        <h3 className="display" style={{ fontSize:18, fontWeight:700 }}>{s.nombre}</h3>
                      </div>
                      <p style={{ fontSize:13, color:'var(--muted)', fontWeight:300, marginBottom:12, lineHeight:1.6 }}>{s.descripcion}</p>
                      <div style={{ display:'flex', gap:20 }}>
                        <span style={{ fontSize:11, letterSpacing:3, textTransform:'uppercase', color:'var(--gold)' }}>
                          ${Number(s.precio_desde).toLocaleString()} MXN
                        </span>
                        <span style={{ fontSize:11, letterSpacing:2, color:'var(--muted)' }}>
                          {s.duracion_min} min
                        </span>
                      </div>
                    </div>
                    <div style={{ display:'flex', gap:6, flexShrink:0 }}>
                      <button className="btn-ghost" style={{ fontSize:10, padding:'7px 14px', letterSpacing:2 }}
                        onClick={() => startEdit(s)}>Editar</button>
                      <button className="btn-danger" style={{ fontSize:10, padding:'7px 14px' }}
                        onClick={() => handleDelete(s.id)}>Desactivar</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

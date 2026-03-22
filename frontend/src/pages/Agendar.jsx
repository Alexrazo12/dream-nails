import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import api from '../api'

export default function Agendar() {
  const [servicios, setServicios] = useState([])
  const [disponibles, setDisponibles] = useState([])
  const [form, setForm] = useState({ nombre_cliente:'', telefono:'', email:'', servicio_id:'', fecha:'', hora:'', notas:'' })
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    api.get('/servicios').then(r => setServicios(r.data)).catch(() => {})
  }, [])

  useEffect(() => {
    if (!form.fecha) return
    api.get(`/citas/disponibilidad?fecha=${form.fecha}`)
      .then(r => setDisponibles(r.data.disponibles))
      .catch(() => setDisponibles([]))
  }, [form.fecha])

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await api.post('/citas', form)
      setDone(true)
    } catch (err) {
      toast.error(err.response?.data?.error || 'Error al enviar, intenta de nuevo')
    } finally { setSubmitting(false) }
  }

  return (
    <>
      <Navbar />
      <div style={{ paddingTop:120, minHeight:'100vh', background:'var(--deep)' }}>
        <div className="container" style={{ padding:'60px 40px 100px' }}>

          {done ? (
            <div style={{ maxWidth:520, margin:'80px auto 0', textAlign:'center' }} className="animate-up">
              <div style={{ fontSize:64, marginBottom:24 }}>💅</div>
              <h2 className="display" style={{ fontSize:48, fontWeight:700, marginBottom:16 }}>
                ¡Listo!
              </h2>
              <p style={{ fontSize:18, fontWeight:300, lineHeight:1.7, color:'var(--muted)', marginBottom:40 }}>
                Tu solicitud fue enviada. Te contactaremos al <strong style={{ color:'var(--gold)' }}>{form.telefono}</strong> para confirmar tu cita.
              </p>
              <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap' }}>
                <button className="btn-gold" onClick={() => { setDone(false); setForm({ nombre_cliente:'', telefono:'', email:'', servicio_id:'', fecha:'', hora:'', notas:'' }) }}>
                  Agendar otra cita
                </button>
                <Link to="/" className="btn-ghost">Volver al inicio</Link>
              </div>
            </div>
          ) : (
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1.2fr', gap:80, alignItems:'start' }}>
              {/* Info */}
              <div className="animate-up">
                <p className="label" style={{ marginBottom:20 }}>Reservaciones</p>
                <h1 className="display" style={{ fontSize:'clamp(40px,6vw,80px)', fontWeight:900, lineHeight:0.95, letterSpacing:-1, marginBottom:32 }}>
                  Agenda<br/>tu <em style={{ color:'var(--gold)' }}>cita</em>
                </h1>
                <p style={{ fontSize:16, fontWeight:300, lineHeight:1.8, color:'var(--muted)', marginBottom:40 }}>
                  Selecciona fecha y hora, y uno de nuestros técnicos te confirmará en menos de 24 hrs.
                </p>

                {/* Services preview */}
                <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                  <p style={{ fontSize:10, letterSpacing:4, textTransform:'uppercase', color:'var(--gold-dim)', marginBottom:4 }}>Servicios disponibles</p>
                  {servicios.map(s => (
                    <div key={s.id} style={{
                      display:'flex', justifyContent:'space-between', alignItems:'center',
                      padding:'12px 0', borderBottom:'1px solid var(--border)',
                    }}>
                      <span style={{ fontSize:15, fontWeight:300 }}>{s.nombre}</span>
                      <span style={{ fontSize:12, letterSpacing:2, color:'var(--gold)' }}>
                        ${Number(s.precio_desde).toLocaleString()}+
                      </span>
                    </div>
                  ))}
                </div>

                <a href="https://wa.me/524444191494" target="_blank" rel="noreferrer" className="btn-ghost" style={{ marginTop:40, display:'inline-flex' }}>
                  WhatsApp directo →
                </a>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="animate-up" style={{
                display:'flex', flexDirection:'column', gap:20,
                background:'var(--card)', padding:48, animationDelay:'0.2s',
              }}>
                <h3 className="display" style={{ fontSize:24, fontWeight:700, marginBottom:8 }}>Datos de tu cita</h3>

                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                  <div className="field">
                    <label className="field-label">Nombre *</label>
                    <input name="nombre_cliente" className="field-input" placeholder="Tu nombre completo" value={form.nombre_cliente} onChange={handleChange} required />
                  </div>
                  <div className="field">
                    <label className="field-label">Teléfono *</label>
                    <input name="telefono" className="field-input" placeholder="444 000 0000" value={form.telefono} onChange={handleChange} required />
                  </div>
                </div>

                <div className="field">
                  <label className="field-label">Email (opcional)</label>
                  <input name="email" type="email" className="field-input" placeholder="tu@correo.com" value={form.email} onChange={handleChange} />
                </div>

                <div className="field">
                  <label className="field-label">Servicio</label>
                  <select name="servicio_id" className="field-select" value={form.servicio_id} onChange={handleChange}>
                    <option value="">Selecciona un servicio</option>
                    {servicios.map(s => <option key={s.id} value={s.id}>{s.nombre} — desde ${Number(s.precio_desde).toLocaleString()}</option>)}
                  </select>
                </div>

                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                  <div className="field">
                    <label className="field-label">Fecha *</label>
                    <input name="fecha" type="date" className="field-input" value={form.fecha} onChange={handleChange} required
                      min={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div className="field">
                    <label className="field-label">Hora *</label>
                    <select name="hora" className="field-select" value={form.hora} onChange={handleChange} required>
                      <option value="">{form.fecha ? `${disponibles.length} horarios disponibles` : 'Elige fecha primero'}</option>
                      {disponibles.map(h => <option key={h} value={h}>{h} hrs</option>)}
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label className="field-label">Referencia o notas</label>
                  <textarea name="notas" className="field-textarea" placeholder="Cuéntanos tu idea o pega link de referencia de Instagram..." value={form.notas} onChange={handleChange} style={{ minHeight:100 }} />
                </div>

                <button type="submit" className="btn-gold" disabled={submitting} style={{ opacity: submitting ? 0.6 : 1, marginTop:8 }}>
                  {submitting ? 'Enviando...' : 'Confirmar solicitud de cita'}
                </button>

                <p style={{ fontSize:12, color:'var(--muted)', letterSpacing:1, textAlign:'center' }}>
                  Te contactaremos para confirmar tu cita ✓
                </p>
              </form>
            </div>
          )}
        </div>
      </div>
      <style>{`@media(max-width:768px){.container > div{grid-template-columns:1fr!important}}`}</style>
      <Footer />
    </>
  )
}

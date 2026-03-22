import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import api from '../api'

export default function Home() {
  const [servicios, setServicios] = useState([])
  const [galeria, setGaleria] = useState([])
  const [form, setForm] = useState({ nombre_cliente:'', telefono:'', servicio_id:'', fecha:'', hora:'', notas:'' })
  const [disponibles, setDisponibles] = useState([])
  const [submitting, setSubmitting] = useState(false)
  const revealRefs = useRef([])

  useEffect(() => {
    api.get('/servicios').then(r => setServicios(r.data)).catch(() => {})
    api.get('/galeria').then(r => setGaleria(r.data.slice(0, 6))).catch(() => {})

    // Scroll reveal
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.style.opacity = 1; e.target.style.transform = 'translateY(0)'; }
      })
    }, { threshold: 0.1 })
    revealRefs.current.forEach(el => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const addReveal = el => { if (el) revealRefs.current.push(el) }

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
      toast.success('¡Cita solicitada! Te contactaremos pronto 💅')
      setForm({ nombre_cliente:'', telefono:'', servicio_id:'', fecha:'', hora:'', notas:'' })
    } catch (err) {
      toast.error(err.response?.data?.error || 'Error al enviar, intenta de nuevo')
    } finally { setSubmitting(false) }
  }

  const revealStyle = {
    opacity: 0,
    transform: 'translateY(32px)',
    transition: 'opacity 0.8s ease, transform 0.8s ease',
  }

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        padding: '120px 40px 80px', position: 'relative', overflow: 'hidden',
        background: 'radial-gradient(ellipse 70% 80% at 60% 50%, rgba(201,169,110,0.06) 0%, transparent 60%)',
      }}>
        {/* BG text */}
        <span style={{
          position: 'absolute', right: '-40px', top: '50%', transform: 'translateY(-50%) rotate(-90deg)',
          fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(120px,18vw,220px)',
          color: 'rgba(201,169,110,0.04)', letterSpacing: 20, whiteSpace: 'nowrap',
          pointerEvents: 'none', userSelect: 'none',
        }}>DREAM ESTUDIO</span>

        <div style={{ maxWidth: 680, position: 'relative', zIndex: 2 }}>
          <p className="label animate-up" style={{ marginBottom: 32 }}>
            San Luis Potosí · Dream Estudio de Uñas
          </p>
          <h1 className="display animate-up" style={{
            fontSize: 'clamp(60px,9vw,120px)', fontWeight: 900,
            lineHeight: 0.9, letterSpacing: -2, marginBottom: 32,
            animationDelay: '0.15s',
          }}>
            Arte en<br />
            <em style={{ color: 'var(--gold)' }}>tus manos</em>
          </h1>
          <p className="animate-up" style={{
            fontSize: 18, fontWeight: 300, lineHeight: 1.7,
            color: 'var(--muted)', maxWidth: 400, marginBottom: 48,
            animationDelay: '0.3s',
          }}>
            Uñas acrílicas, semipermanentes y diseños únicos.
            Porque cada detalle merece ser extraordinario.
          </p>
          <div className="animate-up" style={{ display: 'flex', gap: 24, flexWrap: 'wrap', animationDelay: '0.45s' }}>
            <Link to="/agendar" className="btn-gold">Agenda tu cita</Link>
            <Link to="/galeria" className="btn-ghost">Ver galería →</Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          opacity: 0.4,
        }}>
          <span style={{ fontSize: 10, letterSpacing: 4, textTransform: 'uppercase' }}>Scroll</span>
          <div style={{ width: 1, height: 40, background: 'var(--gold)' }} />
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{
        background: 'var(--gold)', padding: '16px 0', overflow: 'hidden', whiteSpace: 'nowrap',
      }}>
        {[0,1].map(i => (
          <span key={i} style={{
            display: 'inline-block',
            animation: `marquee 22s linear ${i === 1 ? '-11s' : '0s'} infinite`,
          }}>
            {['UÑAS ACRÍLICAS','DISEÑO ARTÍSTICO','SEMIPERMANENTE','NAIL ART','FRENCH PREMIUM','ENCAPSULADOS'].map((t,j) => (
              <span key={j}>
                <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:15, letterSpacing:4, color:'var(--black)', padding:'0 28px' }}>{t}</span>
                <span style={{ color:'rgba(8,8,8,0.35)', padding:'0 4px' }}>◆</span>
              </span>
            ))}
          </span>
        ))}
        <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
      </div>

      {/* ── SERVICES ── */}
      <section style={{ padding: '100px 40px', background: 'var(--off-black)' }}>
        <div className="container">
          <p className="label" ref={addReveal} style={revealStyle}>Nuestros Servicios</p>
          <h2 className="display" ref={addReveal} style={{ ...revealStyle, fontSize: 'clamp(36px,5vw,64px)', fontWeight: 700, lineHeight: 1.05, letterSpacing: -1, margin: '16px 0 56px', transitionDelay: '0.1s' }}>
            Lo que <em style={{ color:'var(--gold)' }}>hacemos</em><br/>por ti
          </h2>
          <div ref={addReveal} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 2, ...revealStyle, transitionDelay: '0.2s' }}>
            {servicios.map((s, i) => (
              <div key={s.id} style={{
                padding: '40px 32px', background: 'var(--card)',
                borderTop: '2px solid transparent', transition: 'all 0.3s', position: 'relative',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderTopColor='var(--gold)'; e.currentTarget.style.background='var(--deep)' }}
                onMouseLeave={e => { e.currentTarget.style.borderTopColor='transparent'; e.currentTarget.style.background='var(--card)' }}
              >
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:56, color:'var(--border)', lineHeight:1, marginBottom:20, transition:'color 0.3s' }}>
                  {String(i+1).padStart(2,'0')}
                </div>
                <h3 className="display" style={{ fontSize:22, fontWeight:700, marginBottom:10 }}>{s.nombre}</h3>
                <p style={{ fontSize:14, fontWeight:300, lineHeight:1.7, color:'var(--muted)', marginBottom:20 }}>{s.descripcion}</p>
                <span style={{ fontSize:12, letterSpacing:3, textTransform:'uppercase', color:'var(--gold)' }}>
                  Desde ${Number(s.precio_desde).toLocaleString()} MXN
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ── */}
      <section style={{ padding: '100px 40px' }}>
        <div className="container">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:48, flexWrap:'wrap', gap:24 }}>
            <div>
              <p className="label" ref={addReveal} style={revealStyle}>Portfolio</p>
              <h2 className="display" ref={addReveal} style={{ ...revealStyle, fontSize:'clamp(36px,5vw,64px)', fontWeight:700, lineHeight:1.05, marginTop:16, transitionDelay:'0.1s' }}>
                Nuestra <em style={{ color:'var(--gold)' }}>galería</em>
              </h2>
            </div>
            <Link to="/galeria" className="btn-ghost" ref={addReveal} style={{ ...revealStyle, transitionDelay:'0.2s' }}>Ver todo →</Link>
          </div>
          <div ref={addReveal} style={{
            ...revealStyle,
            display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:4, transitionDelay:'0.2s',
          }}>
            {galeria.length > 0 ? galeria.map(item => (
              <div key={item.id} style={{ overflow:'hidden', position:'relative', aspectRatio:'1', background:'var(--card)' }}>
                <img
                  src={item.imagen_url.startsWith('/') ? `${import.meta.env.VITE_API_URL?.replace('/api','')}${item.imagen_url}` : item.imagen_url}
                  alt={item.titulo || 'Nail art'}
                  style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.6s ease, filter 0.4s', filter:'saturate(0.85) brightness(0.9)' }}
                  onMouseEnter={e => { e.target.style.transform='scale(1.08)'; e.target.style.filter='saturate(1.1) brightness(0.95)' }}
                  onMouseLeave={e => { e.target.style.transform='scale(1)'; e.target.style.filter='saturate(0.85) brightness(0.9)' }}
                  onError={e => { e.target.src='https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80' }}
                />
                {item.categoria && (
                  <span style={{
                    position:'absolute', bottom:10, left:10,
                    fontSize:9, letterSpacing:3, textTransform:'uppercase',
                    color:'var(--gold-light)', background:'rgba(8,8,8,0.7)', padding:'4px 8px',
                  }}>{item.categoria.replace('_',' ')}</span>
                )}
              </div>
            )) : (
              // Placeholder grid while no photos uploaded
              Array.from({length:6}).map((_,i) => (
                <div key={i} style={{
                  aspectRatio:'1', background:'var(--card)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  border:'1px solid var(--border)',
                }}>
                  <span style={{ fontSize:24, opacity:0.2 }}>💅</span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ── BOOKING FORM ── */}
      <section id="agendar" style={{ padding:'100px 40px', background:'var(--deep)', position:'relative', overflow:'hidden' }}>
        <span style={{
          position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)',
          fontFamily:"'Bebas Neue',sans-serif", fontSize:260, letterSpacing:20,
          color:'rgba(201,169,110,0.025)', whiteSpace:'nowrap', pointerEvents:'none',
        }}>DREAM</span>
        <div className="container" style={{ position:'relative', zIndex:2 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:80, alignItems:'center' }}>
            <div>
              <p className="label" ref={addReveal} style={revealStyle}>Reservaciones</p>
              <h2 className="display" ref={addReveal} style={{ ...revealStyle, fontSize:'clamp(36px,5vw,64px)', fontWeight:700, lineHeight:1.05, margin:'16px 0 24px', transitionDelay:'0.1s' }}>
                Agenda tu<br/><em style={{ color:'var(--gold)' }}>próxima</em><br/>cita
              </h2>
              <p ref={addReveal} style={{ ...revealStyle, fontSize:16, fontWeight:300, lineHeight:1.8, color:'var(--muted)', maxWidth:340, transitionDelay:'0.2s' }}>
                Escríbenos al <strong style={{ color:'var(--gold)' }}>444 419 1494</strong> o usa el formulario.
                Confirmaremos tu cita en menos de 24 horas.
              </p>
              <div ref={addReveal} style={{ ...revealStyle, marginTop:36, display:'flex', flexDirection:'column', gap:12, transitionDelay:'0.3s' }}>
                {['Lun – Sáb: 10:00 am – 7:00 pm','Dom: Previa cita','San Luis Potosí, SLP'].map(t => (
                  <div key={t} style={{ display:'flex', alignItems:'center', gap:12, fontSize:14, color:'var(--muted)', letterSpacing:1 }}>
                    <span style={{ color:'var(--gold)', fontSize:10 }}>◆</span> {t}
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} ref={addReveal} style={{ ...revealStyle, display:'flex', flexDirection:'column', gap:16, transitionDelay:'0.2s' }}>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                <div className="field">
                  <label className="field-label">Nombre *</label>
                  <input name="nombre_cliente" className="field-input" placeholder="Tu nombre" value={form.nombre_cliente} onChange={handleChange} required />
                </div>
                <div className="field">
                  <label className="field-label">Teléfono *</label>
                  <input name="telefono" className="field-input" placeholder="444 000 0000" value={form.telefono} onChange={handleChange} required />
                </div>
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
                    <option value="">{form.fecha ? 'Selecciona hora' : 'Elige fecha primero'}</option>
                    {disponibles.map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
              </div>
              <div className="field">
                <label className="field-label">Notas o referencia</label>
                <textarea name="notas" className="field-textarea" placeholder="Cuéntanos tu idea..." value={form.notas} onChange={handleChange} />
              </div>
              <button type="submit" className="btn-gold" disabled={submitting} style={{ marginTop:8, alignSelf:'flex-start', opacity: submitting ? 0.6 : 1 }}>
                {submitting ? 'Enviando...' : 'Solicitar cita'}
              </button>
            </form>
          </div>
        </div>
        <style>{`@media(max-width:768px){#agendar .container > div{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding:'100px 40px', background:'var(--off-black)' }}>
        <div className="container">
          <p className="label" ref={addReveal} style={revealStyle}>Reseñas</p>
          <h2 className="display" ref={addReveal} style={{ ...revealStyle, fontSize:'clamp(36px,5vw,64px)', fontWeight:700, margin:'16px 0 56px', transitionDelay:'0.1s' }}>
            Lo que dicen<br/><em style={{ color:'var(--gold)' }}>nuestras clientas</em>
          </h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:2 }}>
            {[
              { text:'Mis uñas quedaron increíbles, el diseño superó todas mis expectativas. Definitivamente regreso.', name:'Sofía R.' },
              { text:'Profesionalismo y arte en cada uña. Llevo 6 meses siendo clienta y siempre salgo enamorada del trabajo.', name:'Valentina M.' },
              { text:'El diseño que pedí era muy detallado y lo ejecutaron perfecto. La atención es muy amable y el espacio súper limpio.', name:'Camila T.' },
            ].map((t, i) => (
              <div key={i} ref={addReveal} style={{ ...revealStyle, background:'var(--card)', padding:'36px 32px', transitionDelay: `${i*0.1}s` }}>
                <span style={{ fontFamily:"'Playfair Display',serif", fontSize:56, color:'var(--gold)', opacity:0.25, display:'block', lineHeight:0.6, marginBottom:20 }}>"</span>
                <div style={{ color:'var(--gold)', fontSize:13, marginBottom:12 }}>★★★★★</div>
                <p style={{ fontSize:17, fontWeight:300, fontStyle:'italic', lineHeight:1.7, color:'rgba(245,240,232,0.7)', marginBottom:24 }}>{t.text}</p>
                <span style={{ fontSize:11, letterSpacing:4, textTransform:'uppercase', color:'var(--gold)' }}>— {t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

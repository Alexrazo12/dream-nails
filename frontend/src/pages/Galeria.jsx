import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import api from '../api'

const CATEGORIAS = ['todas','acrilicas','semipermanente','nail_art','french','encapsulados','otros']

export default function Galeria() {
  const [fotos, setFotos] = useState([])
  const [filtro, setFiltro] = useState('todas')
  const [loading, setLoading] = useState(true)
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    const params = filtro !== 'todas' ? `?categoria=${filtro}` : ''
    api.get(`/galeria${params}`)
      .then(r => setFotos(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [filtro])

  const getImgSrc = url => url?.startsWith('/') ? `${import.meta.env.VITE_API_URL?.replace('/api','')}${url}` : url

  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 120, minHeight: '100vh', background: 'var(--black)' }}>
        <div className="container" style={{ padding: '60px 40px 100px' }}>
          <p className="label animate-up">Portfolio</p>
          <h1 className="display animate-up" style={{
            fontSize: 'clamp(48px,7vw,96px)', fontWeight:900, lineHeight:0.92,
            letterSpacing:-2, margin:'16px 0 48px', animationDelay:'0.1s',
          }}>
            Nuestra<br/><em style={{ color:'var(--gold)' }}>galería</em>
          </h1>

          {/* Filter tabs */}
          <div style={{ display:'flex', gap:4, flexWrap:'wrap', marginBottom:48 }}>
            {CATEGORIAS.map(c => (
              <button key={c} onClick={() => setFiltro(c)} style={{
                fontFamily:"'Cormorant Garamond',serif", fontSize:12, fontWeight:300,
                letterSpacing:3, textTransform:'uppercase',
                padding:'10px 20px', border:'1px solid',
                borderColor: filtro===c ? 'var(--gold)' : 'var(--border)',
                background: filtro===c ? 'var(--gold)' : 'transparent',
                color: filtro===c ? 'var(--black)' : 'var(--muted)',
                cursor:'pointer', transition:'all 0.3s',
              }}>
                {c === 'nail_art' ? 'Nail Art' : c.charAt(0).toUpperCase() + c.slice(1)}
              </button>
            ))}
          </div>

          {/* Grid */}
          {loading ? (
            <div style={{ textAlign:'center', padding:'80px 0', color:'var(--gold)', letterSpacing:4 }}>Cargando...</div>
          ) : fotos.length === 0 ? (
            <div style={{ textAlign:'center', padding:'80px 0', color:'var(--muted)' }}>
              <p style={{ fontSize:48, marginBottom:16 }}>💅</p>
              <p style={{ fontSize:16, letterSpacing:2 }}>Próximamente más fotos</p>
            </div>
          ) : (
            <div style={{
              columns: 3, columnGap: 4,
            }}>
              {fotos.map(foto => (
                <div key={foto.id} style={{ breakInside:'avoid', marginBottom:4, overflow:'hidden', cursor:'zoom-in', position:'relative' }}
                  onClick={() => setLightbox(foto)}>
                  <img
                    src={getImgSrc(foto.imagen_url)}
                    alt={foto.titulo || 'Nail art'}
                    style={{ width:'100%', display:'block', transition:'transform 0.5s, filter 0.4s', filter:'saturate(0.85) brightness(0.9)' }}
                    onMouseEnter={e => { e.target.style.transform='scale(1.04)'; e.target.style.filter='saturate(1.1)' }}
                    onMouseLeave={e => { e.target.style.transform='scale(1)'; e.target.style.filter='saturate(0.85) brightness(0.9)' }}
                    onError={e => { e.target.src='https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80' }}
                  />
                  {foto.destacada && (
                    <span style={{
                      position:'absolute', top:10, right:10,
                      background:'var(--gold)', color:'var(--black)',
                      fontSize:9, letterSpacing:3, textTransform:'uppercase', padding:'4px 8px',
                    }}>Destacada</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{
          position:'fixed', inset:0, background:'rgba(8,8,8,0.95)', zIndex:500,
          display:'flex', alignItems:'center', justifyContent:'center', padding:40,
          cursor:'zoom-out',
        }}>
          <button onClick={() => setLightbox(null)} style={{
            position:'absolute', top:24, right:24, background:'none', border:'none',
            color:'var(--cream)', fontSize:28, cursor:'pointer',
          }}>✕</button>
          <img src={getImgSrc(lightbox.imagen_url)} alt={lightbox.titulo}
            style={{ maxWidth:'90vw', maxHeight:'90vh', objectFit:'contain' }}
            onClick={e => e.stopPropagation()} />
          {(lightbox.titulo || lightbox.categoria) && (
            <div style={{
              position:'absolute', bottom:40, left:'50%', transform:'translateX(-50%)',
              textAlign:'center',
            }}>
              {lightbox.titulo && <p style={{ fontSize:20, fontFamily:"'Playfair Display',serif" }}>{lightbox.titulo}</p>}
              {lightbox.categoria && <p style={{ fontSize:11, letterSpacing:4, textTransform:'uppercase', color:'var(--gold)', marginTop:6 }}>{lightbox.categoria.replace('_',' ')}</p>}
            </div>
          )}
        </div>
      )}

      <Footer />
    </>
  )
}

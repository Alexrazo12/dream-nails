import { useEffect, useState, useRef } from 'react'
import toast from 'react-hot-toast'
import AdminLayout from '../../components/AdminLayout'
import api from '../../api'

const CATEGORIAS = ['acrilicas','semipermanente','nail_art','french','encapsulados','otros']

export default function AdminGaleria() {
  const [fotos, setFotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [form, setForm] = useState({ titulo:'', categoria:'otros', destacada:false })
  const [preview, setPreview] = useState(null)
  const fileRef = useRef()

  const fetchFotos = () => {
    api.get('/galeria').then(r => setFotos(r.data)).catch(() => {}).finally(() => setLoading(false))
  }
  useEffect(fetchFotos, [])

  const handleFile = e => {
    const file = e.target.files[0]
    if (!file) return
    setPreview({ file, url: URL.createObjectURL(file) })
  }

  const handleUpload = async e => {
    e.preventDefault()
    if (!preview?.file) return toast.error('Selecciona una imagen')
    setUploading(true)
    const fd = new FormData()
    fd.append('imagen', preview.file)
    fd.append('titulo', form.titulo)
    fd.append('categoria', form.categoria)
    fd.append('destacada', form.destacada)
    try {
      await api.post('/galeria', fd, { headers: { 'Content-Type':'multipart/form-data' } })
      toast.success('Foto subida ✓')
      setPreview(null); setForm({ titulo:'', categoria:'otros', destacada:false })
      if (fileRef.current) fileRef.current.value = ''
      fetchFotos()
    } catch (err) {
      toast.error(err.response?.data?.error || 'Error al subir')
    } finally { setUploading(false) }
  }

  const toggleDestacada = async (foto) => {
    try {
      await api.patch(`/galeria/${foto.id}`, { ...foto, destacada: !foto.destacada })
      fetchFotos()
    } catch { toast.error('Error') }
  }

  const eliminar = async id => {
    if (!confirm('¿Eliminar esta foto?')) return
    try {
      await api.delete(`/galeria/${id}`)
      toast.success('Foto eliminada')
      fetchFotos()
    } catch { toast.error('Error') }
  }

  const getImgSrc = url => url?.startsWith('/') ? `${import.meta.env.VITE_API_URL?.replace('/api','')}${url}` : url

  return (
    <AdminLayout title="Galería">
      <div style={{ display:'grid', gridTemplateColumns:'1fr 2fr', gap:40, alignItems:'start' }}>

        {/* Upload form */}
        <div style={{ background:'var(--card)', padding:32, border:'1px solid var(--border)', position:'sticky', top:40 }}>
          <h3 className="display" style={{ fontSize:20, marginBottom:24 }}>Subir nueva foto</h3>
          <form onSubmit={handleUpload} style={{ display:'flex', flexDirection:'column', gap:16 }}>

            {/* Drop zone */}
            <div
              onClick={() => fileRef.current?.click()}
              style={{
                border:`2px dashed ${preview ? 'var(--gold)' : 'var(--border)'}`,
                borderRadius:2, padding:preview ? 0 : 40,
                textAlign:'center', cursor:'pointer', overflow:'hidden',
                transition:'border-color 0.3s',
                minHeight: preview ? 220 : 'auto',
                position:'relative',
              }}
            >
              {preview ? (
                <>
                  <img src={preview.url} alt="preview" style={{ width:'100%', height:220, objectFit:'cover', display:'block' }} />
                  <div style={{
                    position:'absolute', inset:0, background:'rgba(8,8,8,0.5)',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    opacity:0, transition:'opacity 0.3s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.opacity=1}
                    onMouseLeave={e => e.currentTarget.style.opacity=0}
                  >
                    <span style={{ color:'var(--cream)', fontSize:13, letterSpacing:3 }}>Cambiar foto</span>
                  </div>
                </>
              ) : (
                <>
                  <p style={{ fontSize:32, marginBottom:12 }}>📷</p>
                  <p style={{ fontSize:13, color:'var(--muted)', letterSpacing:1 }}>Click para seleccionar</p>
                  <p style={{ fontSize:11, color:'var(--gold-dim)', marginTop:4 }}>JPG / PNG / WEBP · máx 5MB</p>
                </>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display:'none' }} />

            <div className="field">
              <label className="field-label">Título (opcional)</label>
              <input className="field-input" placeholder="Ej: French con detalles 3D"
                value={form.titulo} onChange={e => setForm(p => ({ ...p, titulo: e.target.value }))} />
            </div>

            <div className="field">
              <label className="field-label">Categoría</label>
              <select className="field-select" value={form.categoria} onChange={e => setForm(p => ({ ...p, categoria: e.target.value }))}>
                {CATEGORIAS.map(c => <option key={c} value={c}>{c.replace('_',' ')}</option>)}
              </select>
            </div>

            <label style={{ display:'flex', alignItems:'center', gap:12, cursor:'pointer' }}>
              <input type="checkbox" checked={form.destacada} onChange={e => setForm(p => ({ ...p, destacada: e.target.checked }))}
                style={{ accentColor:'var(--gold)', width:16, height:16 }} />
              <span style={{ fontSize:13, letterSpacing:2, textTransform:'uppercase', color:'var(--muted)' }}>Foto destacada</span>
            </label>

            <button type="submit" className="btn-gold" disabled={uploading || !preview} style={{ opacity: (uploading || !preview) ? 0.5 : 1 }}>
              {uploading ? 'Subiendo...' : 'Subir foto'}
            </button>
          </form>
        </div>

        {/* Photos grid */}
        <div>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
            <p style={{ fontSize:13, color:'var(--muted)' }}>{fotos.length} fotos en galería</p>
          </div>
          {loading ? (
            <div style={{ padding:60, textAlign:'center', color:'var(--gold)', letterSpacing:4 }}>Cargando...</div>
          ) : (
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))', gap:4 }}>
              {fotos.map(foto => (
                <div key={foto.id} style={{ position:'relative', aspectRatio:'1', overflow:'hidden', background:'var(--card)' }}>
                  <img src={getImgSrc(foto.imagen_url)} alt={foto.titulo}
                    style={{ width:'100%', height:'100%', objectFit:'cover' }}
                    onError={e => { e.target.src='https://images.unsplash.com/photo-1604654894610-df63bc536371?w=200&q=60' }}
                  />
                  {foto.destacada && (
                    <span style={{
                      position:'absolute', top:6, left:6,
                      background:'var(--gold)', color:'var(--black)',
                      fontSize:9, letterSpacing:2, textTransform:'uppercase', padding:'2px 6px',
                    }}>★</span>
                  )}
                  <div style={{
                    position:'absolute', inset:0, background:'rgba(8,8,8,0.85)',
                    display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
                    gap:8, opacity:0, transition:'opacity 0.3s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.opacity=1}
                    onMouseLeave={e => e.currentTarget.style.opacity=0}
                  >
                    <p style={{ fontSize:11, letterSpacing:2, textTransform:'uppercase', color:'var(--muted)', textAlign:'center', padding:'0 8px' }}>
                      {foto.categoria?.replace('_',' ')}
                    </p>
                    <div style={{ display:'flex', gap:6 }}>
                      <button onClick={() => toggleDestacada(foto)} style={{
                        background: foto.destacada ? 'var(--gold)' : 'transparent',
                        border:'1px solid var(--gold)', color: foto.destacada ? 'var(--black)' : 'var(--gold)',
                        fontSize:16, padding:'6px 10px', cursor:'pointer', borderRadius:1,
                      }} title={foto.destacada ? 'Quitar destacada' : 'Marcar destacada'}>★</button>
                      <button onClick={() => eliminar(foto.id)} style={{
                        background:'transparent', border:'1px solid #6b2a2a',
                        color:'#d47070', fontSize:16, padding:'6px 10px', cursor:'pointer', borderRadius:1,
                      }} title="Eliminar">🗑</button>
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

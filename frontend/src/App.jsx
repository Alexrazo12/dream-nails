import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'

// Páginas públicas
import Home from './pages/Home'
import Galeria from './pages/Galeria'
import Agendar from './pages/Agendar'

// Admin
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminCitas from './pages/admin/AdminCitas'
import AdminGaleria from './pages/admin/AdminGaleria'
import AdminServicios from './pages/admin/AdminServicios'

function PrivateRoute({ children }) {
  const { admin, loading } = useAuth()
  if (loading) return <div className="loading-screen">Cargando...</div>
  return admin ? children : <Navigate to="/admin/login" replace />
}

export default function App() {
  return (
    <Routes>
      {/* Públicas */}
      <Route path="/" element={<Home />} />
      <Route path="/galeria" element={<Galeria />} />
      <Route path="/agendar" element={<Agendar />} />

      {/* Admin */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
      <Route path="/admin/citas" element={<PrivateRoute><AdminCitas /></PrivateRoute>} />
      <Route path="/admin/galeria" element={<PrivateRoute><AdminGaleria /></PrivateRoute>} />
      <Route path="/admin/servicios" element={<PrivateRoute><AdminServicios /></PrivateRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

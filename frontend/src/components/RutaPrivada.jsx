import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RutaPrivada({ children }) {
  const { usuario, token, cargando } = useAuth()

  if (cargando) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted text-sm">Cargando...</p>
      </div>
    )
  }

  if (!token || !usuario) {
    return <Navigate to="/login" replace />
  }

  return children
}

import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../api/client'
import { conectarSocket, desconectarSocket } from '../socket'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem('cs_token'))
  const [cargando, setCargando] = useState(true)

  // si hay token guardado, valida la sesión trayendo el perfil actual
  useEffect(() => {
    async function cargarPerfil() {
      if (!token) {
        setCargando(false)
        return
      }
      try {
        const data = await api.get('/auth/perfil', token)
        setUsuario(data.usuario)
        conectarSocket(token)
      } catch {
        // token vencido o inválido
        localStorage.removeItem('cs_token')
        setToken(null)
      } finally {
        setCargando(false)
      }
    }
    cargarPerfil()
  }, [token])

  function guardarSesion(data) {
    localStorage.setItem('cs_token', data.token)
    setToken(data.token)
    setUsuario(data.usuario)
    conectarSocket(data.token)
  }

  async function login(email, password) {
    const data = await api.post('/auth/login', { email, password })
    guardarSesion(data)
    return data.usuario
  }

  async function registrar(payload) {
    const data = await api.post('/auth/registro', payload)
    guardarSesion(data)
    return data.usuario
  }

  function logout() {
    localStorage.removeItem('cs_token')
    setToken(null)
    setUsuario(null)
    desconectarSocket()
  }

  function actualizarUsuarioLocal(usuarioActualizado) {
    setUsuario(usuarioActualizado)
  }

  return (
    <AuthContext.Provider
      value={{ usuario, token, cargando, login, registrar, logout, actualizarUsuarioLocal }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return ctx
}

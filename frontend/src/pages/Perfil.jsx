import { useState, useEffect } from 'react'
import { api } from '../api/client'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import ModalChat from '../components/ModalChat'

const estadoColor = {
  completado: 'text-teal bg-teal/10',
  programado: 'text-yellow-400 bg-yellow-400/10',
  pendiente: 'text-muted bg-white/5',
  cancelado: 'text-red-400 bg-red-400/10',
}

export default function Perfil() {
  const { usuario, token, actualizarUsuarioLocal } = useAuth()
  const { showToast } = useToast()
  const [editando, setEditando] = useState(false)
  const [nuevaEnsena, setNuevaEnsena] = useState('')
  const [nuevaAprende, setNuevaAprende] = useState('')
  const [ensena, setEnsena] = useState(usuario?.ensena || [])
  const [aprende, setAprende] = useState(usuario?.aprende || [])
  const [intercambios, setIntercambios] = useState([])
  const [cargandoIntercambios, setCargandoIntercambios] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (usuario) {
      setEnsena(usuario.ensena)
      setAprende(usuario.aprende)
    }
  }, [usuario])

  useEffect(() => {
    cargarIntercambios()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function cargarIntercambios() {
    setCargandoIntercambios(true)
    try {
      const data = await api.get('/intercambios/me', token)
      setIntercambios(data.intercambios)
    } catch (err) {
      setError(err.message)
    } finally {
      setCargandoIntercambios(false)
    }
  }

  async function guardarPerfil() {
    setGuardando(true)
    try {
      const data = await api.put('/usuarios/me', { ensena, aprende }, token)
      actualizarUsuarioLocal(data.usuario)
      setEditando(false)
      showToast('Perfil actualizado', 'exito')
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setGuardando(false)
    }
  }

  const [actualizandoId, setActualizandoId] = useState(null)
  const [chatAbierto, setChatAbierto] = useState(null)

  async function cambiarEstado(id, nuevoEstado, mensajeExito) {
    setActualizandoId(id)
    try {
      const data = await api.patch(`/intercambios/${id}/estado`, { estado: nuevoEstado }, token)
      setIntercambios(prev => prev.map(i => (i._id === id ? data.intercambio : i)))
      showToast(mensajeExito, 'exito')

      // si se completó, el contador de "sesiones" del usuario cambió en el backend, traemos el perfil de nuevo
      if (nuevoEstado === 'completado') {
        const perfil = await api.get('/auth/perfil', token)
        actualizarUsuarioLocal(perfil.usuario)
      }
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setActualizandoId(null)
    }
  }

  const agregarHabilidad = (valor, setValor, lista, setLista) => {
    const limpio = valor.trim()
    if (!limpio || lista.includes(limpio)) return
    setLista([...lista, limpio])
    setValor('')
  }

  const quitarHabilidad = (habilidad, lista, setLista) => {
    setLista(lista.filter(h => h !== habilidad))
  }

  if (!usuario) return null // RutaPrivada ya se encarga de redirigir

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3 mb-6">
            {error}
          </div>
        )}

        {/* Profile header */}
        <div className="card mb-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center font-display font-800 text-night text-2xl flex-shrink-0"
            style={{ backgroundColor: usuario.avatarColor }}
          >
            {usuario.avatar}
          </div>
          <div className="flex-1">
            <h1 className="font-display font-800 text-2xl text-cream">{usuario.nombre}</h1>
            <p className="text-muted text-sm mt-0.5">
              {usuario.ubicacion} · Miembro desde {new Date(usuario.createdAt).getFullYear()}
            </p>
            <div className="flex items-center gap-4 mt-3 text-sm">
              <span className="text-teal font-600">★ {usuario.rating.toFixed(1)}</span>
              <span className="text-muted">·</span>
              <span className="text-muted">{usuario.sesiones} intercambios</span>
              <span className="text-muted">·</span>
              <span className="text-muted">{ensena.length} habilidades</span>
            </div>
          </div>
          <button
            onClick={() => (editando ? guardarPerfil() : setEditando(true))}
            disabled={guardando}
            className="btn-outline py-2 px-4 text-sm flex-shrink-0 disabled:opacity-60"
          >
            {guardando ? 'Guardando...' : editando ? 'Guardar' : 'Editar perfil'}
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Lo que enseña */}
          <div className="card">
            <div className="section-label">Lo que enseñas</div>
            <div className="flex flex-wrap gap-2 mb-4">
              {ensena.map(h => (
                <span key={h} className="px-3 py-1 bg-teal/10 text-teal text-sm rounded-full font-600 flex items-center gap-1.5">
                  {h}
                  {editando && (
                    <button onClick={() => quitarHabilidad(h, ensena, setEnsena)} className="hover:text-cream">×</button>
                  )}
                </span>
              ))}
            </div>
            {editando && (
              <input
                placeholder="Agregar habilidad y presiona Enter..."
                value={nuevaEnsena}
                onChange={e => setNuevaEnsena(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && agregarHabilidad(nuevaEnsena, setNuevaEnsena, ensena, setEnsena)}
                className="w-full bg-night border border-white/10 rounded-lg px-3 py-2 text-sm text-cream placeholder-muted focus:outline-none focus:border-teal/50"
              />
            )}
          </div>

          {/* Lo que aprende */}
          <div className="card">
            <div className="section-label">Lo que quieres aprender</div>
            <div className="flex flex-wrap gap-2 mb-4">
              {aprende.map(h => (
                <span key={h} className="px-3 py-1 bg-navy text-muted text-sm rounded-full border border-white/10 flex items-center gap-1.5">
                  {h}
                  {editando && (
                    <button onClick={() => quitarHabilidad(h, aprende, setAprende)} className="hover:text-cream">×</button>
                  )}
                </span>
              ))}
            </div>
            {editando && (
              <input
                placeholder="Agregar habilidad y presiona Enter..."
                value={nuevaAprende}
                onChange={e => setNuevaAprende(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && agregarHabilidad(nuevaAprende, setNuevaAprende, aprende, setAprende)}
                className="w-full bg-night border border-white/10 rounded-lg px-3 py-2 text-sm text-cream placeholder-muted focus:outline-none focus:border-teal/50"
              />
            )}
          </div>
        </div>

        {/* Intercambios */}
        <div className="card">
          <div className="section-label">Mis intercambios</div>

          {cargandoIntercambios && <p className="text-muted text-sm py-4">Cargando...</p>}

          {!cargandoIntercambios && intercambios.length === 0 && (
            <p className="text-muted text-sm py-4">Todavía no tienes intercambios. Ve a Explorar y propón uno.</p>
          )}

          <div className="space-y-3">
            {intercambios.map((item) => {
              const esSolicitante = item.solicitante._id === usuario._id
              const contraparte = esSolicitante ? item.receptor : item.solicitante
              const esPendienteParaMi = item.estado === 'pendiente' && !esSolicitante
              const puedoCancelar = item.estado === 'pendiente' && esSolicitante
              const puedoChatear = item.estado !== 'cancelado'
              const actualizando = actualizandoId === item._id

              return (
                <div key={item._id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3.5 px-3 -mx-3 rounded-xl hover:bg-white/[0.02] transition-colors border-b border-white/5 last:border-0">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center font-display font-800 text-night text-xs flex-shrink-0"
                      style={{ backgroundColor: contraparte.avatarColor }}
                    >
                      {contraparte.avatar}
                    </div>
                    <div className="min-w-0">
                      <div className="font-body text-cream text-sm font-600 truncate">Con {contraparte.nombre}</div>
                      <div className="text-muted text-xs mt-0.5 truncate">{item.tema}</div>
                      {item.estado === 'pendiente' && esSolicitante && (
                        <div className="text-muted text-xs mt-0.5 italic">Esperando respuesta de {contraparte.nombre}</div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0 pl-12 sm:pl-0">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-600 whitespace-nowrap ${estadoColor[item.estado]}`}>
                      {item.estado}
                    </span>

                    {esPendienteParaMi && (
                      <>
                        <button
                          disabled={actualizando}
                          onClick={() => cambiarEstado(item._id, 'programado', 'Intercambio aceptado')}
                          className="text-xs px-3 py-1.5 rounded-lg bg-teal text-night font-600 hover:bg-teal/90 disabled:opacity-50"
                        >
                          Aceptar
                        </button>
                        <button
                          disabled={actualizando}
                          onClick={() => cambiarEstado(item._id, 'cancelado', 'Intercambio rechazado')}
                          className="text-xs px-3 py-1.5 rounded-lg border border-white/10 text-muted hover:text-red-400 hover:border-red-400/30 disabled:opacity-50"
                        >
                          Rechazar
                        </button>
                      </>
                    )}

                    {puedoCancelar && (
                      <button
                        disabled={actualizando}
                        onClick={() => cambiarEstado(item._id, 'cancelado', 'Solicitud cancelada')}
                        className="text-xs px-3 py-1.5 rounded-lg border border-white/10 text-muted hover:text-red-400 hover:border-red-400/30 disabled:opacity-50"
                      >
                        Cancelar solicitud
                      </button>
                    )}

                    {item.estado === 'programado' && (
                      <>
                        <button
                          disabled={actualizando}
                          onClick={() => cambiarEstado(item._id, 'completado', 'Marcado como completado')}
                          className="text-xs px-3 py-1.5 rounded-lg border border-teal/30 text-teal hover:bg-teal hover:text-night disabled:opacity-50"
                        >
                          Completado
                        </button>
                        <button
                          disabled={actualizando}
                          onClick={() => cambiarEstado(item._id, 'cancelado', 'Intercambio cancelado')}
                          className="text-xs px-3 py-1.5 rounded-lg border border-white/10 text-muted hover:text-red-400 hover:border-red-400/30 disabled:opacity-50"
                        >
                          No se realizó
                        </button>
                      </>
                    )}

                    {puedoChatear && (
                      <button
                        onClick={() => setChatAbierto({ intercambio: item, contraparte })}
                        className="text-xs px-3 py-1.5 rounded-lg bg-navy border border-white/10 text-cream hover:border-teal/40 flex items-center gap-1.5"
                      >
                        💬 Chat
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <ModalChat
        intercambio={chatAbierto?.intercambio}
        contraparte={chatAbierto?.contraparte}
        onCerrar={() => setChatAbierto(null)}
      />
    </div>
  )
}

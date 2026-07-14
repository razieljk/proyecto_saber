import { useState, useEffect, useRef } from 'react'
import { api } from '../api/client'
import { getSocket } from '../socket'
import { useAuth } from '../context/AuthContext'

function formatoHora(fecha) {
  return new Date(fecha).toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })
}

export default function ModalChat({ intercambio, contraparte, onCerrar }) {
  const { usuario, token } = useAuth()
  const [mensajes, setMensajes] = useState([])
  const [texto, setTexto] = useState('')
  const [cargando, setCargando] = useState(true)
  const [otroEscribiendo, setOtroEscribiendo] = useState(false)
  const finRef = useRef(null)
  const timeoutEscribir = useRef(null)

  useEffect(() => {
    if (!intercambio) return

    const socket = getSocket()
    let activo = true

    async function cargar() {
      setCargando(true)
      try {
        const data = await api.get(`/mensajes/${intercambio._id}`, token)
        if (activo) setMensajes(data.mensajes)
      } catch {
        // si falla la carga inicial no bloqueamos el chat, solo arranca vacío
      } finally {
        if (activo) setCargando(false)
      }
    }
    cargar()

    socket?.emit('unirse', intercambio._id)

    const alRecibirMensaje = (msg) => {
      if (msg.intercambio !== intercambio._id) return
      setMensajes(prev => [...prev, msg])
      if (msg.emisor._id !== usuario._id) setOtroEscribiendo(false)
    }

    const alRecibirEscribiendo = ({ usuarioId }) => {
      if (usuarioId === usuario._id) return
      setOtroEscribiendo(true)
      clearTimeout(timeoutEscribir.current)
      timeoutEscribir.current = setTimeout(() => setOtroEscribiendo(false), 2000)
    }

    socket?.on('mensaje', alRecibirMensaje)
    socket?.on('escribiendo', alRecibirEscribiendo)

    return () => {
      activo = false
      socket?.off('mensaje', alRecibirMensaje)
      socket?.off('escribiendo', alRecibirEscribiendo)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intercambio])

  useEffect(() => {
    finRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [mensajes, otroEscribiendo])

  function handleTexto(e) {
    setTexto(e.target.value)
    getSocket()?.emit('escribiendo', { intercambioId: intercambio._id })
  }

  function enviar(e) {
    e.preventDefault()
    const limpio = texto.trim()
    if (!limpio) return
    getSocket()?.emit('mensaje', { intercambioId: intercambio._id, contenido: limpio })
    setTexto('')
  }

  if (!intercambio) return null

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center px-4" onClick={onCerrar}>
      <div className="absolute inset-0 bg-night/80 backdrop-blur-sm" />

      <div
        className="relative w-full max-w-md h-[75vh] bg-navy border border-white/10 rounded-2xl flex flex-col overflow-hidden shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/5 flex-shrink-0">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center font-display font-800 text-night text-xs flex-shrink-0"
            style={{ backgroundColor: contraparte.avatarColor }}
          >
            {contraparte.avatar || contraparte.nombre?.[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-display font-700 text-cream text-sm truncate">{contraparte.nombre}</div>
            <div className="text-muted text-xs truncate">{intercambio.tema}</div>
          </div>
          <button onClick={onCerrar} className="text-muted hover:text-cream text-lg leading-none px-1">×</button>
        </div>

        {/* mensajes */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
          {cargando && <p className="text-muted text-xs text-center py-6">Cargando conversación...</p>}

          {!cargando && mensajes.length === 0 && (
            <p className="text-muted text-xs text-center py-6">
              Todavía no hay mensajes. Escribe algo para arrancar la conversación 👋
            </p>
          )}

          {mensajes.map(m => {
            const esMio = m.emisor._id === usuario._id
            return (
              <div key={m._id} className={`flex ${esMio ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[75%] rounded-2xl px-3.5 py-2 text-sm ${
                  esMio
                    ? 'bg-teal text-night rounded-br-sm'
                    : 'bg-night text-cream rounded-bl-sm border border-white/5'
                }`}>
                  <p className="break-words">{m.contenido}</p>
                  <span className={`text-[10px] block mt-1 ${esMio ? 'text-night/60' : 'text-muted'}`}>
                    {formatoHora(m.createdAt)}
                  </span>
                </div>
              </div>
            )
          })}

          {otroEscribiendo && (
            <div className="flex justify-start">
              <div className="bg-night border border-white/5 rounded-2xl rounded-bl-sm px-3.5 py-2.5 flex gap-1">
                <span className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          <div ref={finRef} />
        </div>

        {/* input */}
        <form onSubmit={enviar} className="flex items-center gap-2 px-4 py-3 border-t border-white/5 flex-shrink-0">
          <input
            value={texto}
            onChange={handleTexto}
            placeholder="Escribe un mensaje..."
            className="flex-1 bg-night border border-white/10 rounded-full px-4 py-2 text-cream placeholder-muted text-sm focus:outline-none focus:border-teal/50"
          />
          <button
            type="submit"
            disabled={!texto.trim()}
            className="w-9 h-9 rounded-full bg-teal text-night flex items-center justify-center flex-shrink-0 disabled:opacity-40 hover:bg-teal/90 transition-colors"
          >
            ➤
          </button>
        </form>
      </div>
    </div>
  )
}

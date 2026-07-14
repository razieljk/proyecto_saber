import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api/client'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import ModalIntercambio from '../components/ModalIntercambio'

const filtros = ['Todos', 'Programación', 'Diseño', 'Idiomas', 'Música', 'Matemáticas', 'Fotografía', 'Cocina', 'Fitness']

// mismo mapeo que tiene el backend en utils/categorias.js, para que el filtro pinte igual
const CATEGORIAS = {
  Programación: ['Python', 'JavaScript', 'React', 'Node.js', 'Programación web', 'Excel avanzado'],
  Diseño: ['Diseño UX', 'Figma', 'Ilustración', 'Diseño gráfico', 'Illustrator', 'Investigación de usuarios'],
  Idiomas: ['Inglés', 'Francés'],
  Música: ['Guitarra', 'Piano', 'Ukulele'],
  Matemáticas: ['Matemáticas', 'Estadística', 'Física'],
  Fotografía: ['Fotografía', 'Lightroom'],
  Cocina: ['Cocina'],
  Fitness: ['Fitness', 'Yoga'],
}

export default function Explorar() {
  const [filtroActivo, setFiltroActivo] = useState('Todos')
  const [busqueda, setBusqueda] = useState('')
  const [usuarios, setUsuarios] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [modalUsuario, setModalUsuario] = useState(null)
  const [enviando, setEnviando] = useState(false)
  const { usuario, token } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  useEffect(() => {
    const timeout = setTimeout(cargarUsuarios, 300)
    return () => clearTimeout(timeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [busqueda])

  async function cargarUsuarios() {
    setCargando(true)
    setError('')
    try {
      const query = busqueda ? `?busqueda=${encodeURIComponent(busqueda)}` : ''
      const data = await api.get(`/usuarios${query}`)
      setUsuarios(data.usuarios)
    } catch (err) {
      setError(err.message)
    } finally {
      setCargando(false)
    }
  }

  const coincideCategoria = u => {
    if (filtroActivo === 'Todos') return true
    const habilidadesCategoria = CATEGORIAS[filtroActivo] || []
    return [...u.ensena, ...u.aprende].some(h => habilidadesCategoria.includes(h))
  }

  const filtrados = usuarios
    .filter(u => !usuario || u._id !== usuario._id)
    .filter(coincideCategoria)

  function abrirModal(destinatario) {
    if (!token) {
      navigate('/login')
      return
    }
    setModalUsuario(destinatario)
  }

  async function enviarPropuesta(tema) {
    setEnviando(true)
    try {
      await api.post('/intercambios', { receptor: modalUsuario._id, tema }, token)
      showToast(`Le propusiste un intercambio a ${modalUsuario.nombre} 🎉`, 'exito')
      setModalUsuario(null)
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10">
          <div className="section-label">Comunidad</div>
          <h1 className="font-display font-800 text-4xl text-cream mb-2">
            Explorar saberes
          </h1>
          <p className="text-muted">Encuentra tu próximo compañero de aprendizaje</p>
        </div>

        <div className="relative mb-6 max-w-md">
          <input
            type="text"
            placeholder="Buscar habilidad o persona..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            className="w-full bg-navy border border-white/10 rounded-xl px-4 py-3 text-cream placeholder-muted text-sm focus:outline-none focus:border-teal/50 transition-colors"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted text-sm">🔍</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {filtros.map(f => (
            <button
              key={f}
              onClick={() => setFiltroActivo(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-body transition-all duration-200 ${
                filtroActivo === f
                  ? 'bg-teal text-night font-600'
                  : 'bg-navy text-muted hover:text-cream border border-white/5'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3 mb-6 flex items-center justify-between gap-4">
            <span>{error}</span>
            <button onClick={cargarUsuarios} className="text-red-300 underline underline-offset-2 flex-shrink-0">
              Reintentar
            </button>
          </div>
        )}

        {cargando && <p className="text-muted text-center py-10">Cargando personas...</p>}

        {!cargando && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtrados.map(u => (
              <div key={u._id} className="card group hover:-translate-y-1 transition-transform duration-200">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-display font-800 text-night text-sm flex-shrink-0"
                    style={{ backgroundColor: u.avatarColor }}
                  >
                    {u.avatar}
                  </div>
                  <div>
                    <div className="font-display font-700 text-cream">{u.nombre}</div>
                    <div className="text-muted text-xs">{u.ubicacion}</div>
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-teal text-sm font-600">★ {u.rating.toFixed(1)}</div>
                    <div className="text-muted text-xs">{u.sesiones} sesiones</div>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="text-xs text-muted mb-1.5 font-600 uppercase tracking-wide">Enseña</div>
                  <div className="flex flex-wrap gap-1.5">
                    {u.ensena.map(s => (
                      <span key={s} className="px-2.5 py-0.5 bg-teal/10 text-teal text-xs rounded-full font-500">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-5">
                  <div className="text-xs text-muted mb-1.5 font-600 uppercase tracking-wide">Quiere aprender</div>
                  <div className="flex flex-wrap gap-1.5">
                    {u.aprende.map(s => (
                      <span key={s} className="px-2.5 py-0.5 bg-navy text-muted text-xs rounded-full border border-white/10">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => abrirModal(u)}
                  className="w-full py-2.5 rounded-xl border border-teal/30 text-teal text-sm font-600 hover:bg-teal hover:text-night transition-all duration-200"
                >
                  Proponer intercambio
                </button>
              </div>
            ))}
          </div>
        )}

        {!cargando && !error && filtrados.length === 0 && (
          <div className="text-center py-20 text-muted">
            <div className="text-4xl mb-4">🔍</div>
            <p>No encontramos resultados para "{busqueda}"</p>
            <button className="mt-4 text-teal text-sm hover:underline" onClick={() => setBusqueda('')}>
              Limpiar búsqueda
            </button>
          </div>
        )}
      </div>

      <ModalIntercambio
        destinatario={modalUsuario}
        onCerrar={() => setModalUsuario(null)}
        onEnviar={enviarPropuesta}
        enviando={enviando}
      />
    </div>
  )
}

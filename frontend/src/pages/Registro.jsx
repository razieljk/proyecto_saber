import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const habilidadesDisponibles = [
  'Python', 'JavaScript', 'React', 'Diseño UX', 'Figma', 'Ilustración',
  'Inglés', 'Francés', 'Guitarra', 'Piano', 'Fotografía', 'Matemáticas',
  'Estadística', 'Cocina', 'Fitness', 'Yoga', 'Edición de video',
]

export default function Registro() {
  const [paso, setPaso] = useState(1)
  const [form, setForm] = useState({ nombre: '', email: '', password: '' })
  const [ensena, setEnsena] = useState([])
  const [aprende, setAprende] = useState([])
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)
  const { registrar } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const toggleSkill = (skill, lista, setLista) => {
    setLista(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    )
  }

  const validarPaso1 = () => {
    if (!form.nombre || !form.email || !form.password) {
      setError('Completa todos los campos')
      return false
    }
    if (form.password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres')
      return false
    }
    setError('')
    return true
  }

  const irAPaso2 = () => {
    if (validarPaso1()) setPaso(2)
  }

  const finalizarRegistro = async () => {
    setError('')
    setCargando(true)
    try {
      const u = await registrar({ ...form, ensena, aprende })
      showToast(`Bienvenido a ConectaSaberes, ${u.nombre.split(' ')[0]} 🎉`, 'exito')
      navigate('/perfil')
    } catch (err) {
      setError(err.message)
      setPaso(1)
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-16 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="font-display font-800 text-2xl text-cream mb-1">
            Conecta<span className="text-teal">Saberes</span>
          </div>
          <p className="text-muted text-sm">Únete a la comunidad</p>
        </div>

        {/* Steps indicator */}
        <div className="flex items-center gap-2 mb-8 justify-center">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-700 transition-all ${
                paso === s ? 'bg-teal text-night' :
                paso > s ? 'bg-teal/30 text-teal' : 'bg-navy text-muted'
              }`}>
                {paso > s ? '✓' : s}
              </div>
              {s < 3 && <div className={`w-8 h-px ${paso > s ? 'bg-teal/50' : 'bg-white/10'}`} />}
            </div>
          ))}
        </div>

        <div className="card">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-2.5 mb-4">
              {error}
            </div>
          )}

          {paso === 1 && (
            <>
              <h2 className="font-display font-700 text-xl text-cream mb-6">Tu información</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-muted text-xs font-600 uppercase tracking-wide mb-1.5">Nombre completo</label>
                  <input
                    type="text"
                    placeholder="Ana Torres"
                    value={form.nombre}
                    onChange={e => setForm({ ...form, nombre: e.target.value })}
                    className="w-full bg-night border border-white/10 rounded-xl px-4 py-3 text-cream placeholder-muted text-sm focus:outline-none focus:border-teal/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-muted text-xs font-600 uppercase tracking-wide mb-1.5">Correo electrónico</label>
                  <input
                    type="email"
                    placeholder="ana@correo.com"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-night border border-white/10 rounded-xl px-4 py-3 text-cream placeholder-muted text-sm focus:outline-none focus:border-teal/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-muted text-xs font-600 uppercase tracking-wide mb-1.5">Contraseña</label>
                  <input
                    type="password"
                    placeholder="Mínimo 8 caracteres"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    className="w-full bg-night border border-white/10 rounded-xl px-4 py-3 text-cream placeholder-muted text-sm focus:outline-none focus:border-teal/50 transition-colors"
                  />
                </div>
                <button className="btn-primary w-full py-3" onClick={irAPaso2}>
                  Continuar →
                </button>
              </div>
            </>
          )}

          {paso === 2 && (
            <>
              <h2 className="font-display font-700 text-xl text-cream mb-2">¿Qué puedes enseñar?</h2>
              <p className="text-muted text-sm mb-5">Selecciona las habilidades que dominas</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {habilidadesDisponibles.map(s => (
                  <button
                    key={s}
                    onClick={() => toggleSkill(s, ensena, setEnsena)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all duration-150 ${
                      ensena.includes(s)
                        ? 'bg-teal text-night font-600'
                        : 'bg-navy text-muted border border-white/10 hover:border-teal/30'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <button className="btn-outline flex-1 py-2.5" onClick={() => setPaso(1)}>← Atrás</button>
                <button className="btn-primary flex-1 py-2.5" onClick={() => setPaso(3)}>Continuar →</button>
              </div>
            </>
          )}

          {paso === 3 && (
            <>
              <h2 className="font-display font-700 text-xl text-cream mb-2">¿Qué quieres aprender?</h2>
              <p className="text-muted text-sm mb-5">Selecciona lo que te gustaría aprender</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {habilidadesDisponibles.map(s => (
                  <button
                    key={s}
                    onClick={() => toggleSkill(s, aprende, setAprende)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all duration-150 ${
                      aprende.includes(s)
                        ? 'bg-navy border border-teal text-teal font-600'
                        : 'bg-navy text-muted border border-white/10 hover:border-white/20'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <button className="btn-outline flex-1 py-2.5" onClick={() => setPaso(2)}>← Atrás</button>
                <button disabled={cargando} className="btn-primary flex-1 py-2.5 disabled:opacity-60" onClick={finalizarRegistro}>
                  {cargando ? 'Creando...' : 'Crear mi perfil 🎉'}
                </button>
              </div>
            </>
          )}

          {paso === 1 && (
            <div className="mt-6 pt-6 border-t border-white/5 text-center">
              <p className="text-muted text-sm">
                ¿Ya tienes cuenta?{' '}
                <Link to="/login" className="text-teal hover:underline underline-offset-4 font-600">
                  Inicia sesión
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

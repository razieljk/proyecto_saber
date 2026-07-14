import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)
  const { login } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setError('')

    if (!form.email || !form.password) {
      setError('Completa correo y contraseña')
      return
    }

    setCargando(true)
    try {
      const u = await login(form.email, form.password)
      showToast(`Hola de nuevo, ${u.nombre.split(' ')[0]}`, 'exito')
      navigate('/perfil')
    } catch (err) {
      setError(err.message)
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-16">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="font-display font-800 text-2xl text-cream mb-1">
            Conecta<span className="text-teal">Saberes</span>
          </div>
          <p className="text-muted text-sm">Bienvenido de vuelta</p>
        </div>

        <form className="card" onSubmit={handleSubmit}>
          <h2 className="font-display font-700 text-xl text-cream mb-6">Iniciar sesión</h2>

          <div className="space-y-4">
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-2.5">
                {error}
              </div>
            )}

            <div>
              <label className="block text-muted text-xs font-600 uppercase tracking-wide mb-1.5">
                Correo electrónico
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="tu@correo.com"
                className="w-full bg-night border border-white/10 rounded-xl px-4 py-3 text-cream placeholder-muted text-sm focus:outline-none focus:border-teal/50 transition-colors"
              />
            </div>
            <div>
              <label className="block text-muted text-xs font-600 uppercase tracking-wide mb-1.5">
                Contraseña
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-night border border-white/10 rounded-xl px-4 py-3 text-cream placeholder-muted text-sm focus:outline-none focus:border-teal/50 transition-colors"
              />
            </div>

            <div className="flex justify-end">
              <a href="#" className="text-teal text-xs hover:underline underline-offset-4">
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            <button type="submit" disabled={cargando} className="btn-primary w-full py-3 text-base disabled:opacity-60">
              {cargando ? 'Entrando...' : 'Entrar'}
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-white/5 text-center">
            <p className="text-muted text-sm">
              ¿No tienes cuenta?{' '}
              <Link to="/registro" className="text-teal hover:underline underline-offset-4 font-600">
                Regístrate gratis
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

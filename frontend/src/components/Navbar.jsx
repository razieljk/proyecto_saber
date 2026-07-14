import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { usuario, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  const navLinks = [
    { to: '/explorar', label: 'Explorar' },
    { to: '/perfil', label: 'Mi perfil' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-night/95 backdrop-blur-md border-b border-white/5 shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 relative">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="6" cy="16" r="4" fill="#00C9A7" className="group-hover:fill-cream transition-colors duration-200" />
              <circle cx="26" cy="6" r="4" fill="#00C9A7" opacity="0.7" />
              <circle cx="26" cy="26" r="4" fill="#00C9A7" opacity="0.5" />
              <line x1="10" y1="14" x2="22" y2="8" stroke="#00C9A7" strokeWidth="1.5" opacity="0.6" />
              <line x1="10" y1="18" x2="22" y2="24" stroke="#00C9A7" strokeWidth="1.5" opacity="0.6" />
            </svg>
          </div>
          <span className="font-display font-700 text-cream text-lg">
            Conecta<span className="text-teal">Saberes</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`font-body text-sm transition-colors duration-200 ${
                location.pathname === to ? 'text-teal' : 'text-muted hover:text-cream'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          {usuario ? (
            <>
              <span className="text-muted text-sm">Hola, {usuario.nombre.split(' ')[0]}</span>
              <button onClick={handleLogout} className="btn-outline text-sm py-2 px-4">
                Salir
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-outline text-sm py-2 px-4">
                Entrar
              </Link>
              <Link to="/registro" className="btn-primary text-sm py-2 px-4">
                Comenzar gratis
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-cream p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
        >
          <div className={`w-5 h-0.5 bg-cream mb-1.5 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-5 h-0.5 bg-cream mb-1.5 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <div className={`w-5 h-0.5 bg-cream transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-night/98 backdrop-blur-md border-t border-white/5 px-6 py-6 flex flex-col gap-4">
          {navLinks.map(({ to, label }) => (
            <Link key={to} to={to} className="text-cream font-body text-base py-2">
              {label}
            </Link>
          ))}
          <div className="flex flex-col gap-3 mt-2">
            {usuario ? (
              <button onClick={handleLogout} className="btn-outline text-center">Salir</button>
            ) : (
              <>
                <Link to="/login" className="btn-outline text-center">Entrar</Link>
                <Link to="/registro" className="btn-primary text-center">Comenzar gratis</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

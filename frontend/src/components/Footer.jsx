import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="font-display font-700 text-cream text-lg mb-3">
              Conecta<span className="text-teal">Saberes</span>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Plataforma colaborativa para el intercambio de conocimientos y habilidades entre personas.
            </p>
          </div>

          {/* Links */}
          <div>
            <div className="section-label">Plataforma</div>
            <ul className="space-y-2">
              {['Explorar', 'Cómo funciona', 'Categorías', 'Comunidad'].map(item => (
                <li key={item}>
                  <a href="#" className="text-muted text-sm hover:text-cream transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="section-label">Empresa</div>
            <ul className="space-y-2">
              {['Acerca de', 'Contacto', 'Privacidad', 'Términos'].map(item => (
                <li key={item}>
                  <a href="#" className="text-muted text-sm hover:text-cream transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-muted text-xs">
            © 2025 ConectaSaberes. Hecho con intención.
          </p>
          <p className="text-muted text-xs">
            El conocimiento es libre cuando se comparte.
          </p>
        </div>
      </div>
    </footer>
  )
}

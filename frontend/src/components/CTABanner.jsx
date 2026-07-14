import { Link } from 'react-router-dom'

export default function CTABanner() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal/20 via-navy to-night border border-teal/20 p-12 text-center">
          {/* Glow */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-teal/10 blur-3xl" />

          <div className="relative z-10">
            <div className="section-label">Empieza hoy</div>
            <h2 className="font-display font-800 text-4xl md:text-5xl text-cream mb-4">
              Tu conocimiento tiene<br />
              <span className="text-teal">más valor</span> de lo que crees.
            </h2>
            <p className="font-body text-muted text-lg mb-10 max-w-sm mx-auto">
              Únete gratis. Sin suscripciones, sin pagos. Solo intercambio directo entre personas.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/registro" className="btn-primary text-base px-10 py-4">
                Crear mi perfil →
              </Link>
              <Link to="/explorar" className="btn-outline text-base px-10 py-4">
                Explorar primero
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

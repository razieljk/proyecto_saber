const steps = [
  {
    number: '01',
    icon: '🧠',
    title: 'Crea tu perfil de saberes',
    desc: 'Indica qué habilidades puedes enseñar y cuáles quieres aprender. Sin títulos requeridos — solo tu conocimiento real.',
  },
  {
    number: '02',
    icon: '🔗',
    title: 'Conecta con tu match',
    desc: 'La plataforma identifica personas con intereses complementarios. Tú enseñas lo que sabes, ellas te enseñan lo que necesitas.',
  },
  {
    number: '03',
    icon: '📅',
    title: 'Programa y aprende',
    desc: 'Coordinen sesiones por chat, definan horarios y den seguimiento a su progreso. El conocimiento fluye en ambas direcciones.',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-24 relative">
      {/* Subtle divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-b from-transparent to-teal/40" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="section-label">Así funciona</div>
          <h2 className="font-display font-800 text-4xl md:text-5xl text-cream">
            Simple por diseño
          </h2>
          <p className="text-muted mt-4 text-lg max-w-md mx-auto">
            Tres pasos para empezar a intercambiar saberes con tu comunidad.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-14 left-1/6 right-1/6 h-px bg-gradient-to-r from-transparent via-teal/30 to-transparent" />

          {steps.map((step, i) => (
            <div key={i} className="card relative group hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-start gap-4 mb-4">
                <span className="font-display font-800 text-5xl text-teal/20 leading-none group-hover:text-teal/40 transition-colors duration-300">
                  {step.number}
                </span>
                <span className="text-3xl mt-1">{step.icon}</span>
              </div>
              <h3 className="font-display font-700 text-cream text-xl mb-3">
                {step.title}
              </h3>
              <p className="font-body text-muted text-sm leading-relaxed">
                {step.desc}
              </p>
              <div className="mt-4 w-8 h-0.5 bg-teal/40 group-hover:w-full transition-all duration-500 rounded" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

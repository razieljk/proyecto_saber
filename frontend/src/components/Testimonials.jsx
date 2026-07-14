const testimonials = [
  {
    name: 'Ana Torres',
    location: 'Bogotá',
    avatar: 'AT',
    avatarColor: '#00C9A7',
    teaches: 'Diseño UX',
    learns: 'JavaScript',
    quote: 'Llevo 3 meses intercambiando y ya lanzé mi primer proyecto web. Mi match es increíble — me enseña código, yo le enseño cómo pensar en el usuario.',
  },
  {
    name: 'Carlos Mejía',
    location: 'Medellín',
    avatar: 'CM',
    avatarColor: '#4ECDC4',
    teaches: 'Guitarra eléctrica',
    learns: 'Inglés',
    quote: 'Siempre quise aprender inglés pero nunca tuve el dinero para un curso. Aquí lo hago a cambio de enseñar guitarra. El trueque del siglo.',
  },
  {
    name: 'Laura Quintero',
    location: 'Cali',
    avatar: 'LQ',
    avatarColor: '#FF6B6B',
    teaches: 'Matemáticas',
    learns: 'Fotografía',
    quote: 'Daba clases particulares de mate, ahora lo hago aquí y a cambio aprendo fotografía con alguien que lleva años en el tema. Win-win total.',
  },
]

export default function Testimonials() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="section-label">Comunidad real</div>
          <h2 className="font-display font-800 text-4xl text-cream">
            Personas que ya conectan saberes
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="card flex flex-col gap-4">
              {/* Quote */}
              <p className="font-body text-muted text-sm leading-relaxed flex-1">
                <span className="text-teal text-2xl leading-none font-serif mr-1">"</span>
                {t.quote}
              </p>

              {/* Exchange indicator */}
              <div className="flex items-center gap-2 py-2 px-3 bg-night/50 rounded-xl text-xs">
                <span className="text-teal font-600">Enseña:</span>
                <span className="text-cream">{t.teaches}</span>
                <span className="text-muted mx-1">⇄</span>
                <span className="text-teal font-600">Aprende:</span>
                <span className="text-cream">{t.learns}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-night text-xs font-800"
                  style={{ backgroundColor: t.avatarColor }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-display font-700 text-cream text-sm">{t.name}</div>
                  <div className="text-muted text-xs">{t.location}</div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-teal text-xs">★</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

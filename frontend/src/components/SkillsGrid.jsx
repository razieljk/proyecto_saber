const categories = [
  { icon: '💻', name: 'Programación', count: 312, color: 'from-blue-500/20 to-navy' },
  { icon: '🎨', name: 'Diseño', count: 198, color: 'from-purple-500/20 to-navy' },
  { icon: '🗣️', name: 'Idiomas', count: 445, color: 'from-yellow-500/20 to-navy' },
  { icon: '🎸', name: 'Música', count: 267, color: 'from-red-500/20 to-navy' },
  { icon: '📐', name: 'Matemáticas', count: 143, color: 'from-teal/20 to-navy' },
  { icon: '📷', name: 'Fotografía', count: 89, color: 'from-orange-500/20 to-navy' },
  { icon: '🍳', name: 'Cocina', count: 176, color: 'from-green-500/20 to-navy' },
  { icon: '💪', name: 'Fitness', count: 224, color: 'from-pink-500/20 to-navy' },
]

export default function SkillsGrid() {
  return (
    <section className="py-24 bg-navy/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="section-label">Categorías</div>
            <h2 className="font-display font-800 text-4xl text-cream">
              ¿Qué quieres aprender<br />— o enseñar?
            </h2>
          </div>
          <a href="/explorar" className="text-teal font-body text-sm hover:underline underline-offset-4">
            Ver todas las habilidades →
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <button
              key={i}
              className={`card bg-gradient-to-br ${cat.color} text-left group hover:-translate-y-0.5 transition-all duration-200 cursor-pointer`}
            >
              <div className="text-3xl mb-3">{cat.icon}</div>
              <div className="font-display font-700 text-cream text-lg group-hover:text-teal transition-colors duration-200">
                {cat.name}
              </div>
              <div className="font-body text-muted text-xs mt-1">
                {cat.count} personas
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

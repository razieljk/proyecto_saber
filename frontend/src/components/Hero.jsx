import { Link } from 'react-router-dom'

const nodes = [
  { id: 1, x: 50, y: 50, label: '🎸', skill: 'Guitarra', delay: '0s' },
  { id: 2, x: 78, y: 22, label: '💻', skill: 'Python', delay: '0.3s' },
  { id: 3, x: 22, y: 28, label: '🎨', skill: 'Diseño', delay: '0.6s' },
  { id: 4, x: 82, y: 65, label: '🗣️', skill: 'Inglés', delay: '0.9s' },
  { id: 5, x: 18, y: 72, label: '📐', skill: 'Matemáticas', delay: '1.2s' },
  { id: 6, x: 62, y: 88, label: '📸', skill: 'Fotografía', delay: '1.5s' },
]

const connections = [
  [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [3, 5], [5, 6], [4, 6],
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-teal/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-navy/80 blur-2xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center py-20">
        {/* Left: Copy */}
        <div className="relative z-10">
          <div className="section-label">Red de conocimiento colectivo</div>

          <h1 className="font-display font-800 text-5xl md:text-6xl leading-[1.05] text-cream mb-6">
            Enseña lo que<br />
            <span className="text-teal">sabes.</span> Aprende<br />
            lo que <span className="relative inline-block">
              necesitas.
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-teal/50 rounded" />
            </span>
          </h1>

          <p className="font-body text-muted text-lg leading-relaxed mb-8 max-w-md">
            Conecta con personas que dominan lo que quieres aprender — y comparte lo que tú sabes mejor. El intercambio de saberes más directo que existe.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to="/registro" className="btn-primary text-base px-8 py-4">
              Comenzar gratis →
            </Link>
            <Link to="/explorar" className="btn-outline text-base px-8 py-4">
              Explorar habilidades
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-6">
            <div className="flex -space-x-2">
              {['#FF6B6B','#4ECDC4','#45B7D1','#96CEB4'].map((c, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-night flex items-center justify-center text-xs font-600"
                  style={{ backgroundColor: c }}
                >
                  {['A','M','L','C'][i]}
                </div>
              ))}
            </div>
            <p className="text-muted text-sm">
              <span className="text-cream font-600">+2.400</span> personas ya intercambian saberes
            </p>
          </div>
        </div>

        {/* Right: Node network SVG */}
        <div className="relative flex items-center justify-center float-slow">
          <div className="w-full max-w-sm aspect-square relative">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Connection lines */}
              {connections.map(([a, b], i) => {
                const na = nodes.find(n => n.id === a)
                const nb = nodes.find(n => n.id === b)
                return (
                  <line
                    key={i}
                    x1={na.x} y1={na.y}
                    x2={nb.x} y2={nb.y}
                    stroke="#00C9A7"
                    strokeWidth="0.4"
                    opacity="0.3"
                    className="node-line"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                )
              })}

              {/* Nodes */}
              {nodes.map((node) => (
                <g key={node.id}>
                  <circle
                    cx={node.x} cy={node.y} r="6.5"
                    fill="#1A3A5C"
                    stroke="#00C9A7"
                    strokeWidth="0.8"
                    opacity="0.9"
                    className="node-pulse"
                    style={{ animationDelay: node.delay }}
                  />
                  <text
                    x={node.x} y={node.y + 1}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="5"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>

            {/* Floating skill chips */}
            <div className="absolute top-4 right-0 card py-2 px-3 text-xs text-teal font-600 shadow-lg">
              🎸 Enseñas guitarra
            </div>
            <div className="absolute bottom-8 left-0 card py-2 px-3 text-xs text-cream font-600 shadow-lg">
              💻 Aprendes Python
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-40">
        <div className="w-0.5 h-6 bg-muted rounded" />
        <div className="w-1.5 h-1.5 rounded-full bg-muted" />
      </div>
    </section>
  )
}

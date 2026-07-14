import { useState } from 'react'

export default function ModalIntercambio({ destinatario, onCerrar, onEnviar, enviando }) {
  const [tema, setTema] = useState('')

  if (!destinatario) return null

  const handleEnviar = () => {
    if (!tema.trim()) return
    onEnviar(tema.trim())
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center px-6" onClick={onCerrar}>
      <div className="absolute inset-0 bg-night/80 backdrop-blur-sm" />

      <div className="card relative w-full max-w-sm" onClick={e => e.stopPropagation()}>
        <button onClick={onCerrar} className="absolute top-4 right-4 text-muted hover:text-cream text-lg leading-none">
          ×
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-display font-800 text-night text-sm flex-shrink-0"
            style={{ backgroundColor: destinatario.avatarColor }}
          >
            {destinatario.avatar}
          </div>
          <div>
            <div className="font-display font-700 text-cream text-sm">Proponer a {destinatario.nombre}</div>
            <div className="text-muted text-xs">Cuéntale qué te gustaría aprender o compartir</div>
          </div>
        </div>

        <textarea
          autoFocus
          rows={3}
          value={tema}
          onChange={e => setTema(e.target.value)}
          placeholder="Ej: quisiera aprender React a cambio de clases de guitarra"
          className="w-full bg-night border border-white/10 rounded-xl px-4 py-3 text-cream placeholder-muted text-sm focus:outline-none focus:border-teal/50 transition-colors resize-none mb-4"
        />

        <button
          disabled={!tema.trim() || enviando}
          onClick={handleEnviar}
          className="btn-primary w-full py-2.5 disabled:opacity-50"
        >
          {enviando ? 'Enviando...' : 'Enviar propuesta'}
        </button>
      </div>
    </div>
  )
}

import { createContext, useContext, useState, useCallback } from 'react'

const ToastContext = createContext(null)

let idCounter = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((mensaje, tipo = 'info') => {
    const id = ++idCounter
    setToasts(t => [...t, { id, mensaje, tipo }])
    setTimeout(() => {
      setToasts(t => t.filter(x => x.id !== id))
    }, 4000)
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 max-w-sm">
        {toasts.map(t => (
          <div
            key={t.id}
            className={`px-4 py-3 rounded-xl shadow-lg text-sm font-500 border backdrop-blur-md animate-toast ${
              t.tipo === 'error'
                ? 'bg-red-500/15 border-red-500/30 text-red-300'
                : t.tipo === 'exito'
                ? 'bg-teal/15 border-teal/30 text-teal'
                : 'bg-navy/90 border-white/10 text-cream'
            }`}
          >
            {t.mensaje}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast debe usarse dentro de <ToastProvider>')
  return ctx
}

import { createContext, useContext, useState } from 'react'

const ToastContext = createContext(null)

const STYLES = {
  success: 'bg-emerald-600',
  cart: 'bg-brand-600',
  wishlist: 'bg-pink-600',
  error: 'bg-red-600',
  party: 'bg-gradient-to-r from-purple-600 to-pink-600',
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  function showToast(message, type = 'success') {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 2500)
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div className="pointer-events-none fixed bottom-6 right-4 z-[100] flex flex-col items-end gap-2 sm:right-6">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            style={{ animation: 'ss-toast-in 0.3s ease both' }}
            className={`max-w-xs rounded-xl px-4 py-3 text-sm font-bold text-white shadow-2xl ${STYLES[toast.type] || STYLES.success}`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>')
  return ctx
}

import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import Logo from '../../components/Logo.jsx'
import Spinner from '../../components/Spinner.jsx'

export default function AdminLogin() {
  const { user, loading, login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  if (loading) return <Spinner label="Checking session…" />

  if (user?.role === 'admin') return <Navigate to="/admin" replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      const loggedIn = await login(form.email.trim(), form.password)
      if (loggedIn.role !== 'admin') {
        throw new Error('This account does not have administrator access.')
      }
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <div className="flex flex-col items-center text-center">
          <Logo className="h-12 w-12" />
          <h1 className="mt-3 text-2xl font-extrabold text-navy-900">Admin access</h1>
          <p className="mt-1 text-sm text-slate-500">
            Authorised personnel only
          </p>
        </div>

        {error && (
          <div className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="mb-1 block text-sm font-medium text-slate-600">
              Admin email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => {
                setForm((p) => ({ ...p, email: e.target.value }))
                setError('')
              }}
              placeholder="admin@shopsphere.com"
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="mb-1 block text-sm font-medium text-slate-600">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={form.password}
              onChange={(e) => {
                setForm((p) => ({ ...p, password: e.target.value }))
                setError('')
              }}
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-navy-800 active:scale-95"
          >
            Enter dashboard
          </button>
        </form>

        <button
          type="button"
          onClick={() => setForm({ email: 'admin@shopsphere.com', password: 'admin123' })}
          className="mt-4 w-full rounded-xl bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-500 transition-colors hover:bg-slate-100"
        >
          ⚡ Fill demo credentials (admin@shopsphere.com / admin123)
        </button>
      </div>
    </div>
  )
}

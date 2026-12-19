import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Logo from '../components/Logo.jsx'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation() // where the user WANTED to go before login

  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const redirectTo = location.state?.from || '/'

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      await login(form.email.trim(), form.password) // POST /api/auth/login → JWT
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err.message) // show the message AuthContext threw
    }
  }

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-14">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <Logo className="h-12 w-12" />
          <h1 className="mt-3 text-2xl font-extrabold text-navy-900">Welcome back</h1>
          <p className="mt-1 text-sm text-slate-500">
            Login to your ShopSphere account
          </p>
        </div>

        {error && (
          <div className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-600">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-slate-600">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-brand-700 active:scale-95"
          >
            Login
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-500">
          New to ShopSphere?{' '}
          <Link to="/register" className="font-semibold text-brand-600 hover:underline">
            Create an account
          </Link>
        </p>
      </div>

      <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500">
        <p className="font-bold text-slate-600">Demo accounts</p>
        <p className="mt-1">
          Customer: register a new account (any email + 6-char password).
        </p>
        <p>
          Admin: <span className="font-mono">admin@shopsphere.com</span> /{' '}
          <span className="font-mono">admin123</span> (at{' '}
          <Link to="/admin/login" className="font-semibold text-brand-600">
            /admin/login
          </Link>
          ).
        </p>
      </div>
    </div>
  )
}

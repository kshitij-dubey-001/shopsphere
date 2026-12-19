import { NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import Logo from '../../components/Logo.jsx'
import Spinner from '../../components/Spinner.jsx'

const ADMIN_LINKS = [
  { to: '/admin', label: 'Dashboard', icon: '📊', end: true },
  { to: '/admin/products', label: 'Products', icon: '📦' },
  { to: '/admin/orders', label: 'Orders', icon: '🧾' },
  { to: '/admin/customers', label: 'Customers', icon: '👥' },
]

export default function AdminLayout() {
  const { user, loading, logout } = useAuth()
  const navigate = useNavigate()

  if (loading) return <Spinner label="Checking admin session…" />
  if (!user) return <Navigate to="/admin/login" replace />
  if (user.role !== 'admin') return <Navigate to="/" replace />

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="flex w-16 flex-col bg-navy-900 md:w-60">
        <div className="flex items-center gap-2 px-4 py-5">
          <Logo className="h-8 w-8 shrink-0" />
          <span className="hidden text-sm font-extrabold text-white md:block">
            Admin<span className="text-brand-400">Panel</span>
          </span>
        </div>

        <nav className="mt-2 flex flex-1 flex-col gap-1 px-2">
          {ADMIN_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-600 text-white'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <span>{link.icon}</span>
              <span className="hidden md:block">{link.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-3">
          <NavLink
            to="/"
            className="mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <span>🛍️</span>
            <span className="hidden md:block">View store</span>
          </NavLink>
          <button
            type="button"
            onClick={() => {
              logout()
              navigate('/admin/login')
            }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-red-500/20 hover:text-red-300"
          >
            <span>🚪</span>
            <span className="hidden md:block">Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-x-auto p-4 sm:p-6 md:p-8">
        <Outlet />
      </main>
    </div>
  )
}

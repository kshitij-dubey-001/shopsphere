import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useOrders } from '../context/OrdersContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import { formatDate } from '../utils/format.js'

export default function Profile() {
  const { user, updateProfile, logout } = useAuth()
  const { orders, fetchMyOrders } = useOrders()
  const { itemCount } = useCart()

  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' })
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetchMyOrders().catch(() => {}) // silent – the page still renders
  }, [])

  useEffect(() => {
    if (user && !editing) setForm({ name: user.name, phone: user.phone || '' })
  }, [user, editing])

  const myOrders = orders

  async function handleSave(e) {
    e.preventDefault()
    if (form.name.trim().length < 2) return
    try {
      await updateProfile({ name: form.name.trim(), phone: form.phone.trim() })
      setEditing(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">My profile</h1>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-600 text-3xl font-extrabold text-white">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <h2 className="mt-4 text-lg font-bold text-navy-900">{user?.name}</h2>
          <p className="text-sm text-slate-500">{user?.email}</p>
          <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">
            {user?.role} member
          </p>

          <button
            type="button"
            onClick={() => {
              logout()
              window.location.href = '/'
            }}
            className="mt-5 w-full rounded-full border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
          >
            Logout
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
              Account details
            </h2>
            {!editing && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="text-sm font-semibold text-brand-600 hover:underline"
              >
                Edit
              </button>
            )}
          </div>

          {saved && (
            <p className="mt-3 rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-700">
              ✓ Profile updated
            </p>
          )}

          {editing ? (
            <form onSubmit={handleSave} className="mt-4 space-y-4">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-600">
                  Full name
                </label>
                <input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-600">
                  Mobile number
                </label>
                <input
                  id="phone"
                  value={form.phone}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-700"
                >
                  Save changes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(false)
                    setForm({ name: user.name, phone: user.phone || '' })
                  }}
                  className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:border-slate-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <dt className="text-slate-500">Full name</dt>
                <dd className="font-semibold text-navy-900">{user?.name}</dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <dt className="text-slate-500">Email</dt>
                <dd className="font-semibold text-navy-900">{user?.email}</dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <dt className="text-slate-500">Phone</dt>
                <dd className="font-semibold text-navy-900">{user?.phone || '—'}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Member since</dt>
                <dd className="font-semibold text-navy-900">
                  {user?.createdAt ? formatDate(user.createdAt) : 'Today'}
                </dd>
              </div>
            </dl>
          )}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Link
          to="/orders"
          className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
        >
          <p className="text-3xl font-extrabold text-brand-600">{myOrders.length}</p>
          <p className="mt-1 text-sm font-medium text-slate-500">Orders placed</p>
        </Link>
        <Link
          to="/cart"
          className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
        >
          <p className="text-3xl font-extrabold text-brand-600">{itemCount}</p>
          <p className="mt-1 text-sm font-medium text-slate-500">Items in cart</p>
        </Link>
        <Link
          to="/products"
          className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
        >
          <p className="text-3xl font-extrabold text-brand-600">→</p>
          <p className="mt-1 text-sm font-medium text-slate-500">Continue shopping</p>
        </Link>
      </div>
    </div>
  )
}

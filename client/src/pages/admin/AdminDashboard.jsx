import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useProducts } from '../../context/ProductsContext.jsx'
import { api } from '../../utils/api.js'
import Spinner from '../../components/Spinner.jsx'
import { formatPrice, formatDate, statusClass, ORDER_STATUSES } from '../../utils/format.js'

function StatCard({ label, value, sub, icon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className="text-2xl">{icon}</span>
      </div>
      <p className="mt-2 text-3xl font-extrabold text-navy-900">{value}</p>
      {sub && <p className="mt-1 text-xs text-slate-400">{sub}</p>}
    </div>
  )
}

export default function AdminDashboard() {
  const { resetProducts } = useProducts()
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let alive = true
    api('/admin/stats')
      .then((s) => alive && setStats(s))
      .catch((err) => alive && setError(err.message))
    return () => {
      alive = false
    }
  }, [])

  async function handleReset() {
    if (!confirm('Reset all products to the original demo items?')) return
    try {
      await resetProducts()
    } catch (err) {
      alert(err.message)
    }
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm font-medium text-red-600">
        {error}
      </div>
    )
  }
  if (!stats) return <Spinner label="Loading dashboard…" />

  const maxCount = Math.max(1, ...ORDER_STATUSES.map((s) => stats.statusCounts[s] || 0))

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-navy-900">Dashboard</h1>
          <p className="text-sm text-slate-500">ShopSphere overview at a glance</p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-500 transition-colors hover:border-brand-400 hover:text-brand-600"
        >
          ↺ Reset demo products
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total products" value={stats.productCount} sub="in catalogue" icon="📦" />
        <StatCard
          label="Total customers"
          value={stats.customerCount}
          sub="registered accounts"
          icon="👥"
        />
        <StatCard label="Total orders" value={stats.orderCount} sub="all time" icon="🧾" />
        <StatCard
          label="Total sales"
          value={formatPrice(stats.sales)}
          sub="excluding cancelled"
          icon="💰"
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
              Recent orders
            </h2>
            <Link to="/admin/orders" className="text-xs font-semibold text-brand-600 hover:underline">
              View all →
            </Link>
          </div>
          {stats.recentOrders.length === 0 ? (
            <p className="mt-6 text-center text-sm text-slate-400">
              No orders yet – place one from the storefront to see it here.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100">
              {stats.recentOrders.map((order) => (
                <li key={order.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-navy-900">
                      {order.id}
                    </p>
                    <p className="text-xs text-slate-400">
                      {order.customer.name} · {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${statusClass(order.status)}`}>
                      {order.status}
                    </span>
                    <span className="text-sm font-bold text-navy-900">
                      {formatPrice(order.amount.total)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
            Orders by status
          </h2>
          <div className="mt-5 space-y-4">
            {ORDER_STATUSES.map((status) => {
              const count = stats.statusCounts[status] || 0
              const width = (count / maxCount) * 100
              return (
                <div key={status}>
                  <div className="mb-1 flex justify-between text-xs font-medium">
                    <span className="text-slate-600">{status}</span>
                    <span className="text-navy-900">{count}</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-brand-600 transition-all duration-500"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
          {stats.orderCount === 0 && (
            <p className="mt-4 text-center text-xs text-slate-400">
              Chart fills up as orders come in.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

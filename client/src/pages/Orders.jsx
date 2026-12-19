import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useOrders } from '../context/OrdersContext.jsx'
import Spinner from '../components/Spinner.jsx'
import { formatPrice, formatDate, statusClass } from '../utils/format.js'

export default function Orders() {
  const { orders, loading, fetchMyOrders } = useOrders()

  useEffect(() => {
    fetchMyOrders().catch(() => {}) // errors surface as the empty state
  }, [])

  if (loading && orders.length === 0) return <Spinner label="Loading your orders…" />

  const myOrders = orders

  if (myOrders.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <p className="text-6xl">📦</p>
        <h1 className="mt-4 text-2xl font-bold text-navy-900">No orders yet</h1>
        <p className="mt-2 text-slate-500">
          When you place an order, it will appear here.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Start shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">My orders</h1>
      <p className="mt-1 text-sm text-slate-500">
        {myOrders.length} {myOrders.length === 1 ? 'order' : 'orders'} placed
      </p>

      <div className="mt-8 space-y-4">
        {myOrders.map((order) => (
          <Link
            key={order.id}
            to={`/order/${order.id}`}
            className="block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-navy-900">{order.id}</p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {formatDate(order.createdAt)} · {order.items.length}{' '}
                  {order.items.length === 1 ? 'item' : 'items'}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${statusClass(order.status)}`}
                >
                  {order.status}
                </span>
                <span className="text-base font-extrabold text-navy-900">
                  {formatPrice(order.amount.total)}
                </span>
              </div>
            </div>

            <p className="mt-3 truncate text-sm text-slate-500">
              {order.items.map((i) => `${i.name} ×${i.qty}`).join(', ')}
            </p>
            <p className="mt-2 text-xs font-semibold text-brand-600">View details →</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

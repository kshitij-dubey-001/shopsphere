import { useEffect, useState } from 'react'
import { useOrders } from '../../context/OrdersContext.jsx'
import Spinner from '../../components/Spinner.jsx'
import { formatPrice, formatDate, statusClass, ORDER_STATUSES } from '../../utils/format.js'

export default function AdminOrders() {
  const { orders, loading, fetchAllOrders, updateOrderStatus } = useOrders()
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    fetchAllOrders().catch(() => {}) // error shows up as the empty state
  }, [])

  if (loading && orders.length === 0) return <Spinner label="Loading orders…" />

  const visible = filter === 'All' ? orders : orders.filter((o) => o.status === filter)

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-navy-900">Orders</h1>
          <p className="text-sm text-slate-500">{orders.length} orders total</p>
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-navy-900 focus:border-brand-400 focus:outline-none"
        >
          <option>All</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
              <th className="p-4">Order</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Date</th>
              <th className="p-4">Items</th>
              <th className="p-4">Total</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {visible.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50/60">
                <td className="p-4 font-mono text-xs font-bold text-navy-900">{order.id}</td>
                <td className="p-4">
                  <p className="font-semibold text-navy-900">{order.customer.name}</p>
                  <p className="text-xs text-slate-400">{order.customer.email}</p>
                </td>
                <td className="p-4 text-slate-600">{formatDate(order.createdAt)}</td>
                <td className="p-4 text-slate-600">
                  {order.items.reduce((sum, i) => sum + i.qty, 0)}
                </td>
                <td className="p-4 font-bold text-navy-900">
                  {formatPrice(order.amount.total)}
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${statusClass(order.status)}`}
                    >
                      {order.status}
                    </span>
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                      aria-label={`Change status of ${order.id}`}
                      className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-600 focus:border-brand-400 focus:outline-none"
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr>
                <td colSpan={6} className="p-10 text-center text-sm text-slate-400">
                  {orders.length === 0
                    ? 'No orders yet – place an order from the storefront.'
                    : `No orders with status “${filter}”.`}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

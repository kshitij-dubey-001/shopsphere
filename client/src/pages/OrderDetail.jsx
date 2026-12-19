import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useOrders } from '../context/OrdersContext.jsx'
import Spinner from '../components/Spinner.jsx'
import { formatPrice, formatDate, statusClass, ORDER_STATUSES } from '../utils/format.js'

export default function OrderDetail() {
  const { orderId } = useParams()
  const { getOrder } = useOrders()

  const [order, setOrder] = useState(null)
  const [state, setState] = useState('loading') // 'loading' | 'ok' | 'missing'

  useEffect(() => {
    let alive = true
    getOrder(orderId).then((o) => {
      if (!alive) return
      setOrder(o)
      setState(o ? 'ok' : 'missing')
    })
    return () => {
      alive = false
    }
  }, [orderId])

  if (state === 'loading') return <Spinner label="Loading order…" />

  if (state === 'missing' || !order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-navy-900">Order not found</h1>
        <p className="mt-2 text-sm text-slate-500">
          You don't have permission to view this order.
        </p>
        <Link to="/orders" className="mt-4 inline-block text-brand-600 hover:underline">
          ← Back to my orders
        </Link>
      </div>
    )
  }

  const currentIndex = ORDER_STATUSES.indexOf(order.status)
  const cancelled = order.status === 'Cancelled'

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link to="/orders" className="text-sm font-medium text-brand-600 hover:underline">
        ← Back to my orders
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-navy-900">{order.id}</h1>
          <p className="mt-1 text-sm text-slate-500">
            Placed on {formatDate(order.createdAt)}
          </p>
        </div>
        <span className={`rounded-full px-4 py-1.5 text-sm font-bold ${statusClass(order.status)}`}>
          {order.status}
        </span>
      </div>

      {!cancelled && (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
            Order status
          </h2>
          <ol className="mt-5 flex items-center">
            {ORDER_STATUSES.filter((s) => s !== 'Cancelled').map((status, i, arr) => {
              const done = i <= currentIndex
              return (
                <li key={status} className="flex flex-1 items-center last:flex-none">
                  <div className="flex flex-col items-center">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                        done ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {done ? '✓' : i + 1}
                    </span>
                    <span
                      className={`mt-2 text-[11px] font-semibold ${
                        done ? 'text-brand-600' : 'text-slate-400'
                      }`}
                    >
                      {status}
                    </span>
                  </div>
                  {i < arr.length - 1 && (
                    <span
                      className={`mx-1 mb-6 h-0.5 flex-1 ${
                        i < currentIndex ? 'bg-brand-600' : 'bg-slate-200'
                      }`}
                    />
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      )}

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
            Items ({order.items.length})
          </h2>
          <ul className="mt-4 space-y-3">
            {order.items.map((item) => (
              <li key={item.productId} className="flex items-center justify-between gap-3 text-sm">
                <span className="text-slate-600">
                  
                  {item.name}
                  <span className="ml-1 text-slate-400">× {item.qty}{item.size ? ` · Size ${item.size}` : ''}</span>
                </span>
                <span className="shrink-0 font-semibold text-navy-900">
                  {formatPrice(item.price * item.qty)}
                </span>
              </li>
            ))}
          </ul>
          <hr className="my-4 border-slate-100" />
          <dl className="space-y-1.5 text-sm text-slate-600">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{formatPrice(order.amount.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Delivery</dt>
              <dd>{order.amount.shipping === 0 ? 'FREE' : formatPrice(order.amount.shipping)}</dd>
            </div>
            <div className="flex justify-between text-base font-extrabold text-navy-900">
              <dt>Total</dt>
              <dd>{formatPrice(order.amount.total)}</dd>
            </div>
          </dl>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
              Delivery address
            </h2>
            <p className="mt-3 text-sm font-semibold text-navy-900">
              {order.customer.name}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {order.address.line}
              <br />
              {order.address.city}, {order.address.state} – {order.address.pincode}
              <br />
              Phone: {order.customer.phone}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
              Payment
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              {order.paymentMethod === 'cod'
                ? '💵 Cash on Delivery'
                : '💳 Mock UPI / Card (demo)'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

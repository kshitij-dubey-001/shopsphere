import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useOrders } from '../context/OrdersContext.jsx'
import Spinner from '../components/Spinner.jsx'
import { formatPrice, formatDate } from '../utils/format.js'

export default function OrderConfirmation() {
  const { orderId } = useParams()
  const { getOrder } = useOrders()

  const [order, setOrder] = useState(null)
  const [state, setState] = useState('loading')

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

  if (state === 'loading') return <Spinner label="Loading your order…" />

  if (state === 'missing' || !order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-navy-900">Order not found</h1>
        <Link to="/products" className="mt-4 inline-block text-brand-600 hover:underline">
          Back to shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="relative overflow-hidden rounded-3xl border border-emerald-200 bg-emerald-50 p-8 pt-10 text-center">
        {['🎉', '🎊', '🥳', '✨', '🎁', '🎉', '🎊', '🥳'].map((e, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="pointer-events-none absolute text-2xl"
            style={{
              left: `${6 + i * 12}%`,
              animation: `ss-confetti-fall ${1.6 + (i % 3) * 0.3}s ease-in ${i * 0.15}s infinite`,
            }}
          >
            {e}
          </span>
        ))}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 text-3xl text-white">
          ✓
        </div>
        <h1 className="mt-4 text-3xl font-black text-navy-900">
          Hooray! 🎉 Your order is placed!
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Thank you for shopping with ShopSphere. A confirmation has been sent to{' '}
          <span className="font-semibold">{order.customer.email}</span>.
        </p>
        <div className="mt-4 inline-block rounded-full bg-white px-4 py-2 text-sm font-bold text-navy-900 shadow-sm">
          Order ID: {order.id}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap justify-between gap-2 text-sm">
          <span className="text-slate-500">Placed on</span>
          <span className="font-semibold text-navy-900">{formatDate(order.createdAt)}</span>
        </div>
        <div className="mt-2 flex flex-wrap justify-between gap-2 text-sm">
          <span className="text-slate-500">Payment</span>
          <span className="font-semibold text-navy-900">
            {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Mock UPI / Card'}
          </span>
        </div>
        <div className="mt-2 flex flex-wrap justify-between gap-2 text-sm">
          <span className="text-slate-500">Delivering to</span>
          <span className="font-semibold text-navy-900">
            {order.address.line}, {order.address.city}, {order.address.state} –{' '}
            {order.address.pincode}
          </span>
        </div>
        <hr className="my-4 border-slate-100" />
        <ul className="space-y-2">
          {order.items.map((item) => (
            <li key={item.productId} className="flex justify-between text-sm">
              <span className="text-slate-600">
                {item.name} × {item.qty}{item.size ? ` · Size ${item.size}` : ''}
              </span>
              <span className="font-semibold text-navy-900">
                {formatPrice(item.price * item.qty)}
              </span>
            </li>
          ))}
        </ul>
        <hr className="my-4 border-slate-100" />
        <div className="flex justify-between text-base font-extrabold text-navy-900">
          <span>Total paid</span>
          <span>{formatPrice(order.amount.total)}</span>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          to={`/order/${order.id}`}
          className="rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white hover:bg-brand-700"
        >
          View order details
        </Link>
        <Link
          to="/products"
          className="rounded-full border border-slate-200 px-6 py-3 text-sm font-bold text-slate-600 hover:border-brand-400 hover:text-brand-600"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  )
}

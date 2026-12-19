import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useOrders } from '../context/OrdersContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { formatPrice } from '../utils/format.js'

const EMPTY_ADDRESS = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
}

export default function Checkout() {
  const { items, subtotal, shipping, total, clearCart } = useCart()
  const { createOrder } = useOrders()
  const { user } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [address, setAddress] = useState({
    ...EMPTY_ADDRESS,
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  })
  const [payment, setPayment] = useState('cod')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [orderError, setOrderError] = useState('')

  if (items.length === 0) {
    return <Navigate to="/cart" replace />
  }

  function handleChange(e) {
    const { name, value } = e.target
    setAddress((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  function validate() {
    const next = {}
    if (address.fullName.trim().length < 2) next.fullName = 'Enter your full name'
    if (!/^[6-9]\d{9}$/.test(address.phone.trim()))
      next.phone = 'Enter a valid 10-digit mobile number'
    if (!/^\S+@\S+\.\S+$/.test(address.email.trim()))
      next.email = 'Enter a valid email address'
    if (address.address.trim().length < 6) next.address = 'Enter your full address'
    if (!address.city.trim()) next.city = 'City is required'
    if (!address.state.trim()) next.state = 'State is required'
    if (!/^\d{6}$/.test(address.pincode.trim())) next.pincode = '6-digit pincode required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function placeOrder(e) {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    setOrderError('')
    try {
      const order = await createOrder({
        customer: {
          name: address.fullName.trim(),
          email: address.email.trim().toLowerCase(),
          phone: address.phone.trim(),
        },
        address: {
          line: address.address.trim(),
          city: address.city.trim(),
          state: address.state.trim(),
          pincode: address.pincode.trim(),
        },
        items: items.map((i) => ({
          productId: i.id,
          name: i.name,

          image: i.image,
          size: i.size || null,
          price: i.price,
          qty: i.qty,
        })),
        amount: { subtotal, shipping, total },
        paymentMethod: payment, // 'cod' | 'mock'
      })

      clearCart()
      showToast('Hooray! 🎉 Your order is placed', 'party')
      navigate(`/order-confirmation/${order.id}`, { replace: true })
    } catch (err) {
      setOrderError(err.message) // e.g. "Cannot reach the server…"
    } finally {
      setSubmitting(false)
    }
  }

  function field(name, label, props = {}) {
    return (
      <div>
        <label htmlFor={name} className="mb-1 block text-sm font-medium text-slate-600">
          {label}
        </label>
        <input
          id={name}
          name={name}
          value={address[name]}
          onChange={handleChange}
          className={`w-full rounded-xl border px-4 py-2.5 text-sm text-navy-900 focus:outline-none focus:ring-2 ${
            errors[name]
              ? 'border-red-400 focus:ring-red-100'
              : 'border-slate-200 focus:border-brand-400 focus:ring-brand-100'
          }`}
          {...props}
        />
        {errors[name] && (
          <p className="mt-1 text-xs font-medium text-red-600">{errors[name]}</p>
        )}
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">Checkout</h1>

      <ol className="mt-4 flex gap-2 text-xs font-semibold text-slate-400">
        <li className="text-emerald-600">1. Cart ✓</li>
        <li className="text-brand-600">2. Address & payment</li>
        <li>3. Confirmation</li>
      </ol>

      <form onSubmit={placeOrder} className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
              Delivery address
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {field('fullName', 'Full name', { placeholder: 'e.g. Aarav Sharma' })}
              {field('phone', 'Mobile number', {
                placeholder: '10-digit number',
                inputMode: 'numeric',
                maxLength: 10,
              })}
              <div className="sm:col-span-2">
                {field('email', 'Email', { type: 'email', placeholder: 'you@example.com' })}
              </div>
              <div className="sm:col-span-2">
                {field('address', 'Address (house, street, area)', {
                  placeholder: 'Flat / House no., Street, Landmark',
                })}
              </div>
              {field('city', 'City', { placeholder: 'e.g. Nagpur' })}
              {field('state', 'State', { placeholder: 'e.g. Maharashtra' })}
              {field('pincode', 'Pincode', {
                placeholder: '6-digit pin',
                inputMode: 'numeric',
                maxLength: 6,
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
              Payment method
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Demo checkout – no real money is processed.
            </p>
            <div className="mt-4 space-y-3">
              {[
                {
                  value: 'cod',
                  title: 'Cash on Delivery',
                  desc: 'Pay when the order arrives at your door',
                },
                {
                  value: 'mock',
                  title: 'Mock UPI / Card',
                  desc: 'Simulated payment – always "succeeds"',
                },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                    payment === option.value
                      ? 'border-brand-500 bg-brand-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={option.value}
                    checked={payment === option.value}
                    onChange={(e) => setPayment(e.target.value)}
                    className="mt-1 h-4 w-4 accent-brand-600"
                  />
                  <span>
                    <span className="block text-sm font-semibold text-navy-900">
                      {option.title}
                    </span>
                    <span className="block text-xs text-slate-500">{option.desc}</span>
                  </span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <div className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
            Order summary
          </h2>
          <ul className="mt-4 max-h-56 space-y-3 overflow-y-auto pr-1">
            {items.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-2 text-sm">
                <span className="text-slate-600">
                  
                  {item.name.length > 26 ? item.name.slice(0, 26) + '…' : item.name}{' '}
                  <span className="text-slate-400">× {item.qty}</span>
                </span>
                <span className="shrink-0 font-semibold text-navy-900">
                  {formatPrice(item.price * item.qty)}
                </span>
              </li>
            ))}
          </ul>
          <hr className="my-4 border-slate-100" />
          <dl className="space-y-2 text-sm text-slate-600">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Delivery</dt>
              <dd>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</dd>
            </div>
            <div className="flex justify-between text-base font-extrabold text-navy-900">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
          {orderError && (
            <p className="mt-3 rounded-xl bg-red-50 px-4 py-2.5 text-center text-sm font-medium text-red-600">
              {orderError}
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="mt-5 w-full rounded-full bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-brand-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Placing your order…' : 'Place order'}
          </button>
          <Link
            to="/cart"
            className="mt-3 block text-center text-sm font-medium text-brand-600 hover:underline"
          >
            Back to cart
          </Link>
        </div>
      </form>
    </div>
  )
}

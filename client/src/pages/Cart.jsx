import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'
import ProductImage from '../components/ProductImage.jsx'

export default function Cart() {
  const {
    items,
    updateQuantity,
    removeFromCart,
    subtotal,
    shipping,
    total,
    itemCount,
  } = useCart()
  const navigate = useNavigate()

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <p className="text-6xl">🛒</p>
        <h1 className="mt-4 text-2xl font-bold text-navy-900">Your cart is empty</h1>
        <p className="mt-2 text-slate-500">
          Looks like you haven't added anything yet.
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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
        Shopping cart{' '}
        <span className="text-base font-medium text-slate-400">
          ({itemCount} {itemCount === 1 ? 'item' : 'items'})
        </span>
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <div
              key={item.uid}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <Link to={`/product/${item.id}`} className="shrink-0">
                <ProductImage product={item} className="h-20 w-20 rounded-xl" />
              </Link>

              <div className="flex flex-1 flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <Link
                    to={`/product/${item.id}`}
                    className="text-sm font-semibold text-navy-900 hover:text-brand-600"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-slate-400">{item.brand}{item.size ? ` · Size: ${item.size}` : ''}</p>

                  <div className="mt-2 flex items-center gap-3">
                    <div className="flex items-center rounded-full border border-slate-200">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.uid, item.qty - 1)}
                        className="px-3 py-1.5 font-bold text-slate-600 hover:text-brand-600"
                        aria-label={`Decrease ${item.name}`}
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm font-bold">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.uid, item.qty + 1)}
                        disabled={item.qty >= item.countInStock}
                        className="px-3 py-1.5 font-bold text-slate-600 hover:text-brand-600 disabled:opacity-40"
                        aria-label={`Increase ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.uid)}
                      className="text-xs font-medium text-red-500 transition-colors hover:text-red-700 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <p className="text-base font-extrabold text-navy-900 sm:text-right">
                  {formatPrice(item.price * item.qty)}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
            Price details
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between text-slate-600">
              <dt>Subtotal ({itemCount} items)</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-slate-600">
              <dt>Delivery</dt>
              <dd className={shipping === 0 ? 'font-semibold text-emerald-600' : ''}>
                {shipping === 0 ? 'FREE' : formatPrice(shipping)}
              </dd>
            </div>
            <hr className="border-slate-100" />
            <div className="flex justify-between text-base font-extrabold text-navy-900">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>

          {subtotal < 499 && (
            <p className="mt-3 rounded-xl bg-brand-50 p-3 text-xs text-brand-700">
              Add items worth {formatPrice(499 - subtotal)} more for FREE delivery 🚚
            </p>
          )}

          <button
            type="button"
            onClick={() => navigate('/checkout')}
            className="mt-5 w-full rounded-full bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-brand-700 active:scale-95"
          >
            Proceed to checkout
          </button>

          <Link
            to="/products"
            className="mt-3 block text-center text-sm font-medium text-brand-600 hover:underline"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  )
}

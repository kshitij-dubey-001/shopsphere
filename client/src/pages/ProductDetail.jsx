import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useProducts } from '../context/ProductsContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { formatPrice, discountPercent } from '../utils/format.js'
import Rating from '../components/Rating.jsx'
import ProductImage from '../components/ProductImage.jsx'
import ProductCard from '../components/ProductCard.jsx'

export default function ProductDetail() {
  const { id } = useParams()
  const { getProduct, products } = useProducts()
  const { addToCart } = useCart()
  const { isLiked, toggleWishlist } = useWishlist()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const product = getProduct(id)

  const [qty, setQty] = useState(1)
  const [size, setSize] = useState(null)
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <p className="text-5xl">😕</p>
        <h1 className="mt-4 text-2xl font-bold text-navy-900">Product not found</h1>
        <p className="mt-2 text-slate-500">
          This product may have been removed by the administrator.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Browse products
        </Link>
      </div>
    )
  }

  const off = discountPercent(product.price, product.oldPrice)
  const outOfStock = product.countInStock <= 0
  const hasSizes = Array.isArray(product.sizes) && product.sizes.length > 0
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)
  const liked = isLiked(product.id)

  function requireSize() {
    if (hasSizes && !size) {
      showToast('Please select a size first', 'error')
      return false
    }
    return true
  }

  function handleAdd() {
    if (!requireSize()) return
    addToCart(product, qty, size)
    showToast('Added to your cart 🛒', 'cart')
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  function handleBuyNow() {
    if (!requireSize()) return
    addToCart(product, qty, size)
    showToast('Added to your cart 🛒', 'cart')
    navigate('/cart')
  }

  function handleLike() {
    const addedToWishlist = toggleWishlist(product)
    showToast(addedToWishlist ? 'Wishlist added ❤️' : 'Removed from wishlist', 'wishlist')
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <nav className="mb-6 text-sm text-slate-500">
        <Link to="/" className="hover:text-brand-600">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/products" className="hover:text-brand-600">Products</Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-navy-900">{product.name}</span>
      </nav>

      <div className="grid items-start gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
          <ProductImage product={product} src={product.image} className="h-auto w-full" />
        </div>

        <div>
          <div className="flex items-start justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              {product.brand} · {product.category}
            </p>
            <button
              type="button"
              onClick={handleLike}
              aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition-all hover:scale-110"
            >
              <svg
                className={`h-5 w-5 ${liked ? 'fill-pink-500 text-pink-500' : 'text-slate-400'}`}
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                fill={liked ? 'currentColor' : 'none'}
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
              </svg>
            </button>
          </div>

          <h1 className="mt-2 text-2xl font-extrabold leading-tight text-navy-900 sm:text-3xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <Rating value={product.rating} count={product.numReviews} />
            <span className="text-sm text-slate-400">·</span>
            <span className="text-sm text-slate-500">
              {outOfStock ? (
                <span className="font-semibold text-red-600">Out of stock</span>
              ) : (
                <span className="font-semibold text-emerald-600">In stock</span>
              )}
              {!outOfStock && product.countInStock <= 10 && (
                <span className="text-amber-600"> – only {product.countInStock} left</span>
              )}
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-navy-900">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice > product.price && (
              <>
                <span className="text-lg text-slate-400 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
                <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-bold text-red-700">
                  {off}% OFF
                </span>
              </>
            )}
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Inclusive of all taxes · Free delivery on orders above ₹499
          </p>

          {hasSizes && (
            <div className="mt-6">
              <p className="text-sm font-bold text-navy-900">
                Select size <span className="font-normal text-slate-400">(required)</span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`min-w-[52px] rounded-lg border px-3.5 py-2 text-sm font-bold transition-all ${
                      size === s
                        ? 'border-brand-600 bg-brand-600 text-white shadow-md'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-brand-400 hover:text-brand-600'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-slate-200 bg-white">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={qty <= 1}
                className="px-4 py-2.5 text-lg font-bold text-slate-600 hover:text-brand-600 disabled:opacity-40"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-10 text-center text-sm font-bold text-navy-900">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(product.countInStock, q + 1))}
                disabled={qty >= product.countInStock}
                className="px-4 py-2.5 text-lg font-bold text-slate-600 hover:text-brand-600 disabled:opacity-40"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              disabled={outOfStock}
              className="flex-1 rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-brand-700 active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {added ? '✓ Added to cart' : 'Add to cart'}
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              disabled={outOfStock}
              className="flex-1 rounded-full border-2 border-brand-600 px-6 py-3 text-sm font-bold text-brand-600 transition-all hover:bg-brand-50 active:scale-95 disabled:cursor-not-allowed disabled:border-slate-300 disabled:text-slate-400"
            >
              Buy now
            </button>
          </div>

          <div className="mt-8">
            <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
              Description
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {product.description}
            </p>
          </div>

          <div className="mt-6 rounded-2xl bg-slate-50 p-5">
            <h3 className="text-sm font-bold text-navy-900">Key features</h3>
            <ul className="mt-2 space-y-1.5">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="text-brand-600">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-navy-900">
            Related products
          </h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

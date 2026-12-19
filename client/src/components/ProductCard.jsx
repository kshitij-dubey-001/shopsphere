import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { formatPrice, discountPercent } from '../utils/format.js'
import Rating from './Rating.jsx'
import ProductImage from './ProductImage.jsx'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { isLiked, toggleWishlist } = useWishlist()
  const { showToast } = useToast()

  const liked = isLiked(product.id)
  const off = discountPercent(product.price, product.oldPrice)
  const outOfStock = product.countInStock <= 0

  function handleAdd(e) {
    e.preventDefault() // don't open the product page when clicking the button
    addToCart(product, 1)
    showToast('Added to your cart 🛒', 'cart')
  }

  function handleLike(e) {
    e.preventDefault()
    const added = toggleWishlist(product)
    if (added) {
      showToast('Wishlist added ❤️', 'wishlist')
    } else {
      showToast('Removed from wishlist', 'wishlist')
    }
  }

  return (
    <div className="group h-full overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/product/${product.id}`} className="flex h-full flex-col">
        <div className="relative overflow-hidden bg-slate-50">
          <ProductImage
            product={product}
            className="h-44 w-full transition-transform duration-300 group-hover:scale-105"
          />

          {off > 0 && (
            <span className="absolute left-3 top-3 rounded-md bg-red-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
              {off}% OFF
            </span>
          )}
          {product.isBestSeller && (
            <span className="absolute left-3 top-10 rounded-md bg-navy-900 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
              Best seller
            </span>
          )}

          <button
            type="button"
            onClick={handleLike}
            aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={liked}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm transition-transform hover:scale-110"
          >
            <svg
              className={`h-4 w-4 transition-colors ${liked ? 'fill-pink-500 text-pink-500' : 'text-slate-400'}`}
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              fill={liked ? 'currentColor' : 'none'}
            >
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
            </svg>
          </button>

          {outOfStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/75">
              <span className="rounded-full bg-navy-900 px-4 py-1.5 text-xs font-bold text-white">
                Out of stock
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            {product.brand}
          </p>
          <h3 className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm font-medium leading-snug text-navy-900 transition-colors group-hover:text-brand-600">
            {product.name}
          </h3>

          <div className="mt-1.5">
            <Rating value={product.rating} count={product.numReviews} />
          </div>

          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-red-600">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice > product.price && (
              <span className="text-sm text-slate-400 line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            disabled={outOfStock}
            className="mt-3 w-full rounded-lg bg-brand-600 px-3 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-700 active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {outOfStock ? 'Out of stock' : 'Add to cart'}
          </button>
        </div>
      </Link>
    </div>
  )
}

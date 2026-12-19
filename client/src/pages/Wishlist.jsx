import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import ProductCard from '../components/ProductCard.jsx'

export default function Wishlist() {
  const { items, removeFromWishlist } = useWishlist()
  const { showToast } = useToast()

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <p className="text-6xl">💝</p>
        <h1 className="mt-4 text-2xl font-bold text-navy-900">Your wishlist is empty</h1>
        <p className="mt-2 text-slate-500">
          Tap the heart on any product to save it here.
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

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <span className="mb-3 block h-1.5 w-16 rounded-full bg-gradient-to-r from-pink-500 to-rose-500" />
          <h1 className="text-2xl font-black tracking-tight text-navy-900 sm:text-3xl">
            My Wishlist
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            {items.length} {items.length === 1 ? 'item' : 'items'} saved
          </p>
        </div>
        <Link to="/products" className="text-sm font-bold text-brand-600 hover:underline">
          Add more →
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
        {items.map((product) => (
          <div key={product.id} className="relative">
            <ProductCard product={product} />
            <button
              type="button"
              onClick={() => {
                removeFromWishlist(product.id)
                showToast('Removed from wishlist', 'wishlist')
              }}
              className="absolute -right-2 -top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-sm font-bold text-red-500 shadow-md transition-all hover:scale-110 hover:bg-red-50"
              aria-label={`Remove ${product.name} from wishlist`}
              title="Remove from wishlist"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

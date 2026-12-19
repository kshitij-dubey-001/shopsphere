import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import Logo from './Logo.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useWishlist } from '../context/WishlistContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { CATEGORIES } from '../data/products.js'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Deals', to: '/products?deals=1' },
  { label: 'Electronics', to: '/products?category=Electronics' },
  { label: 'Fashion', to: '/products?category=Fashion' },
  { label: 'Home & Kitchen', to: '/products?category=Home%20%26%20Kitchen' },
  { label: 'Beauty', to: '/products?category=Beauty' },
  { label: 'Sports', to: '/products?category=Sports' },
  { label: 'Books', to: '/products?category=Books' },
]

export default function Navbar() {
  const { itemCount } = useCart()
  const { user, logout } = useAuth()
  const { items: wishlist } = useWishlist()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [listening, setListening] = useState(false)

  function handleSearch(e) {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products')
    setMenuOpen(false)
  }

  function startVoiceSearch() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      showToast('Voice search is not supported in this browser', 'error')
      return
    }
    const recognition = new SpeechRecognition()
    recognition.lang = 'en-IN'
    recognition.interimResults = false

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript
      setQuery(text)
      navigate(`/products?q=${encodeURIComponent(text)}`)
      showToast(`Searching for “${text}” 🎙️`, 'success')
    }
    recognition.onerror = () => {
      showToast('Could not hear you – try again', 'error')
    }
    recognition.onend = () => setListening(false)

    setListening(true)
    recognition.start()
  }

  function linkClass({ isActive }) {
    return isActive
      ? 'text-brand-600 font-semibold'
      : 'text-slate-600 font-medium hover:text-brand-600'
  }

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:gap-5">
        <Link to="/" className="flex h-full shrink-0 items-center gap-2">
          <Logo className="h-9 w-9" />
          <span className="flex flex-col justify-center leading-tight">
            <span className="text-lg font-extrabold tracking-tight text-navy-900">
              Shop<span className="text-brand-600">Sphere</span>
            </span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400 sm:block">
              World of Shopping
            </span>
          </span>
        </Link>

        <form
          onSubmit={handleSearch}
          className="relative mx-auto hidden h-10 w-full max-w-2xl items-center md:flex"
        >
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for products..."
            className="h-10 w-full rounded-full border border-slate-200 bg-slate-100 py-2 pl-5 pr-12 text-sm text-navy-900 placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
          <button
            type="button"
            onClick={startVoiceSearch}
            aria-label="Voice search"
            title={listening ? 'Listening…' : 'Search by voice'}
            className={`absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full transition-colors ${
              listening
                ? 'animate-pulse bg-red-100 text-red-600'
                : 'text-slate-400 hover:bg-brand-50 hover:text-brand-600'
            }`}
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 2a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z" />
              <path d="M19 10a7 7 0 0 1-14 0" />
              <path d="M12 17v4" />
            </svg>
          </button>
        </form>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Link
            to={user ? '/profile' : '/login'}
            className="flex items-center gap-2 rounded-full p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-brand-600"
            aria-label={user ? 'My profile' : 'Login'}
            title={user ? user.name : 'Login'}
          >
            {user ? (
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                {user.name.charAt(0).toUpperCase()}
              </span>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
            )}
          </Link>

          <Link
            to="/wishlist"
            className="relative rounded-full p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-pink-600"
            aria-label={`Wishlist with ${wishlist.length} items`}
            title="My wishlist"
          >
            <svg
              className={`h-5 w-5 ${wishlist.length > 0 ? 'fill-pink-500 text-pink-500' : ''}`}
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              fill={wishlist.length > 0 ? 'currentColor' : 'none'}
            >
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
            </svg>
            {wishlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-pink-500 px-1 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            className="relative rounded-full p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-brand-600"
            aria-label={`Cart with ${itemCount} items`}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L21 7H6" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-full p-2 text-slate-600 transition-colors hover:bg-slate-100 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <div className="hidden border-t border-slate-100 lg:block">
        <div className="mx-auto flex h-11 max-w-7xl items-center gap-6 px-4 sm:px-6">
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-2 text-sm font-bold text-navy-900 transition-colors hover:text-brand-600"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              All Categories
              <span className="text-[10px]">▼</span>
            </button>
            <div className="invisible absolute left-0 top-full z-50 w-60 rounded-xl border border-slate-200 bg-white py-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.name}
                  to={`/products?category=${encodeURIComponent(cat.name)}`}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
                >
                  
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          <nav className="flex items-center gap-5 overflow-x-auto">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.label} to={link.to} end={link.to === '/'} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <span className="ml-auto flex shrink-0 items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-xs font-bold text-brand-700">
            🚚 Free Delivery On First Order!
          </span>
        </div>
      </div>

      <form onSubmit={handleSearch} className="border-t border-slate-100 px-4 py-3 md:hidden">
        <div className="relative">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for products..."
            className="w-full rounded-full border border-slate-200 bg-slate-100 py-2.5 pl-4 pr-11 text-sm focus:border-brand-400 focus:bg-white focus:outline-none"
          />
          <button
            type="button"
            onClick={startVoiceSearch}
            aria-label="Voice search"
            className={`absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full ${
              listening ? 'animate-pulse bg-red-100 text-red-600' : 'text-slate-400'
            }`}
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 2a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z" />
              <path d="M19 10a7 7 0 0 1-14 0" />
              <path d="M12 17v4" />
            </svg>
          </button>
        </div>
      </form>

      {menuOpen && (
        <nav className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <hr className="my-2 border-slate-100" />
            <Link to="/wishlist" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Wishlist ({wishlist.length})
            </Link>
            {user ? (
              <>
                <Link to="/orders" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                  My orders
                </Link>
                <Link to="/profile" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                  Profile
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout()
                    setMenuOpen(false)
                    navigate('/')
                  }}
                  className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                  Login
                </Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                  Create account
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}

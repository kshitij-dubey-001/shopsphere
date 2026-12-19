import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

const FOOTER_COLUMNS = [
  {
    title: 'Shop',
    links: [
      { label: 'All products', to: '/products' },
      { label: 'Trending deals', to: '/products?deals=1' },
      { label: 'Best sellers', to: '/products?sort=popular' },
      { label: 'Cart', to: '/cart' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Login', to: '/login' },
      { label: 'Create account', to: '/register' },
      { label: 'My orders', to: '/orders' },
      { label: 'Profile', to: '/profile' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', to: '/' },
      { label: 'Sell on ShopSphere', to: '/' },
      { label: 'Careers', to: '/' },
      { label: 'Press', to: '/' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Shipping & returns', to: '/' },
      { label: 'FAQ', to: '/' },
      { label: 'Contact us', to: '/' },
      { label: 'Privacy policy', to: '/' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <Logo className="h-9 w-9" />
              <span className="text-lg font-extrabold tracking-tight text-white">
                Shop<span className="text-brand-400">Sphere</span>
              </span>
            </div>
            <div className="mt-5 flex gap-3">
              {['X', 'in', 'f', '▶'].map((social) => (
                <span
                  key={social}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 text-xs font-bold text-slate-400 transition-all hover:border-brand-400 hover:bg-brand-600 hover:text-white"
                >
                  {social}
                </span>
              ))}
            </div>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-slate-400 transition-colors hover:text-brand-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-slate-500 sm:text-left">
          <p>© {new Date().getFullYear()} ShopSphere – World of Shopping.</p>
        </div>
      </div>
    </footer>
  )
}

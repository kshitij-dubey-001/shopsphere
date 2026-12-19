import { Link, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard.jsx'
import Pagination from '../components/Pagination.jsx'
import { useProducts } from '../context/ProductsContext.jsx'
import { CATEGORIES } from '../data/products.js'

const PAGE_SIZE = 8

const SORT_OPTIONS = [
  { value: 'popular', label: 'Popularity' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest first' },
]

export default function Products() {
  const { products } = useProducts()
  const [searchParams, setSearchParams] = useSearchParams()

  const query = searchParams.get('q') || ''
  const category = searchParams.get('category') || ''
  const sort = searchParams.get('sort') || 'popular'
  const dealsOnly = searchParams.get('deals') === '1'
  const page = Math.max(1, Number(searchParams.get('page')) || 1)

  let filtered = products.filter((p) => {
    const matchesQuery =
      !query ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.brand.toLowerCase().includes(query.toLowerCase())
    const matchesCategory = !category || p.category === category
    const matchesDeals = !dealsOnly || p.isDeal
    return matchesQuery && matchesCategory && matchesDeals
  })

  filtered = [...filtered].sort((a, b) => {
    if (sort === 'price_asc') return a.price - b.price
    if (sort === 'price_desc') return b.price - a.price
    if (sort === 'newest') return new Date(b.createdAt) - new Date(a.createdAt)
    return b.rating * b.numReviews - a.rating * a.numReviews
  })

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  function setParam(key, value) {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    next.delete('page') // back to page 1 on any filter change
    setSearchParams(next)
  }

  function setPage(n) {
    const next = new URLSearchParams(searchParams)
    next.set('page', String(n))
    setSearchParams(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <nav className="mb-6 text-sm text-slate-500">
        <Link to="/" className="hover:text-brand-600">Home</Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-navy-900">Products</span>
      </nav>

      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className="w-full shrink-0 lg:w-60">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-wide text-navy-900">
              Categories
            </h3>
            <ul className="mt-3 space-y-1">
              <li>
                <button
                  type="button"
                  onClick={() => setParam('category', '')}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    !category ? 'bg-brand-50 font-semibold text-brand-700' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  All categories
                </button>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.name}>
                  <button
                    type="button"
                    onClick={() => setParam('category', cat.name)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                      category === cat.name
                        ? 'bg-brand-50 font-semibold text-brand-700'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>
                      {cat.name}
                    </span>
                    <span className="text-xs text-slate-400">
                      {products.filter((p) => p.category === cat.name).length}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <hr className="my-4 border-slate-100" />

            <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={dealsOnly}
                onChange={(e) => setParam('deals', e.target.checked ? '1' : '')}
                className="h-4 w-4 rounded border-slate-300 text-brand-600 accent-brand-600"
              />
              On sale only
            </label>

            {(query || category || dealsOnly) && (
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className="mt-4 w-full rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-brand-400 hover:text-brand-600"
              >
                Clear all filters
              </button>
            )}
          </div>
        </aside>

        <div className="flex-1">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              <span className="font-bold text-navy-900">{filtered.length}</span>{' '}
              {filtered.length === 1 ? 'product' : 'products'} found
              {query && (
                <>
                  {' '}for “<span className="font-medium text-navy-900">{query}</span>”
                </>
              )}
            </p>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-sm text-slate-500">
                Sort by
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => setParam('sort', e.target.value)}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-navy-900 focus:border-brand-400 focus:outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {visible.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4">
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
              <p className="text-4xl">🔍</p>
              <h3 className="mt-3 text-lg font-bold text-navy-900">No products found</h3>
              <p className="mt-1 text-sm text-slate-500">
                Try a different search term or clear your filters.
              </p>
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className="mt-4 rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-700"
              >
                Clear filters
              </button>
            </div>
          )}

          <Pagination page={safePage} totalPages={totalPages} onChange={setPage} />
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { useProducts } from '../../context/ProductsContext.jsx'
import { CATEGORIES } from '../../data/products.js'
import { formatPrice } from '../../utils/format.js'
import ProductImage from '../../components/ProductImage.jsx'

const EMPTY_FORM = {
  name: '',
  brand: '',
  category: CATEGORIES[0].name,
  price: '',
  oldPrice: '',
  countInStock: '',
  description: '',
}

export default function AdminProducts() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts()

  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [search, setSearch] = useState('')

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  )

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function startEdit(product) {
    setEditingId(product.id)
    setForm({
      name: product.name,
      brand: product.brand,
      category: product.category,

      price: String(product.price),
      oldPrice: String(product.oldPrice || ''),
      countInStock: String(product.countInStock),
      description: product.description,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function resetForm() {
    setEditingId(null)
    setForm(EMPTY_FORM)
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (!form.name.trim() || !form.brand.trim()) return alert('Name and brand are required.')
    const price = Number(form.price)
    const stock = Number(form.countInStock)
    if (!Number.isFinite(price) || price <= 0) return alert('Enter a valid price.')
    if (!Number.isInteger(stock) || stock < 0) return alert('Stock must be 0 or more.')

    const payload = {
      name: form.name.trim(),
      brand: form.brand.trim(),
      category: form.category,
      price,
      oldPrice: Number(form.oldPrice) || price,
      countInStock: stock,
      description: form.description.trim() || 'No description provided.',
      features: [],
      isBestSeller: false,
      isDeal: false,
      isFeatured: false,
    }

    try {
      if (editingId) {
        await updateProduct(editingId, payload)
      } else {
        await addProduct(payload)
      }
      resetForm()
    } catch (err) {
      alert(err.message)
    }
  }

  async function handleDelete(product) {
    if (confirm(`Delete "${product.name}"? This cannot be undone.`)) {
      try {
        await deleteProduct(product.id)
        if (editingId === product.id) resetForm()
      } catch (err) {
        alert(err.message)
      }
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-navy-900">Products</h1>
      <p className="text-sm text-slate-500">
        {products.length} items in catalogue
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-1"
        >
          <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
            {editingId ? 'Edit product' : 'Add new product'}
          </h2>

          <div className="mt-4 space-y-3">
            {[
              { name: 'name', label: 'Product name', placeholder: 'e.g. Wireless Mouse' },
              { name: 'brand', label: 'Brand', placeholder: 'e.g. Logitech' },
            ].map((f) => (
              <div key={f.name}>
                <label className="mb-1 block text-xs font-semibold text-slate-500">
                  {f.label}
                </label>
                <input
                  name={f.name}
                  value={form[f.name]}
                  onChange={handleChange}
                  placeholder={f.placeholder}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>
            ))}

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-500">Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-brand-400 focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { name: 'price', label: 'Price ₹' },
                { name: 'oldPrice', label: 'MRP ₹' },
                { name: 'countInStock', label: 'Stock' },
              ].map((f) => (
                <div key={f.name}>
                  <label className="mb-1 block text-xs font-semibold text-slate-500">
                    {f.label}
                  </label>
                  <input
                    name={f.name}
                    type="number"
                    min="0"
                    value={form[f.name]}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
                  />
                </div>
              ))}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-500">
                Description
              </label>
              <textarea
                name="description"
                rows={3}
                value={form.description}
                onChange={handleChange}
                placeholder="Short product description…"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              type="submit"
              className="flex-1 rounded-full bg-brand-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-700"
            >
              {editingId ? 'Save changes' : 'Add product'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:border-slate-300"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
              Inventory
            </h2>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products…"
              className="rounded-full border border-slate-200 px-4 py-1.5 text-sm focus:border-brand-400 focus:outline-none"
            />
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
                  <th className="pb-3 pr-3">Product</th>
                  <th className="pb-3 pr-3">Category</th>
                  <th className="pb-3 pr-3">Price</th>
                  <th className="pb-3 pr-3">Stock</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50/60">
                    <td className="py-3 pr-3">
                      <div className="flex items-center gap-2.5">
                        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-50">
                          <ProductImage product={product} className="h-10 w-10" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-navy-900">
                            {product.name}
                          </p>
                          <p className="text-xs text-slate-400">{product.brand}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-3 text-slate-600">{product.category}</td>
                    <td className="py-3 pr-3 font-semibold text-navy-900">
                      {formatPrice(product.price)}
                    </td>
                    <td className="py-3 pr-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                          product.countInStock === 0
                            ? 'bg-red-100 text-red-700'
                            : product.countInStock <= 10
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {product.countInStock}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => startEdit(product)}
                        className="mr-3 text-xs font-bold text-brand-600 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(product)}
                        className="text-xs font-bold text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-sm text-slate-400">
                      No products match “{search}”.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

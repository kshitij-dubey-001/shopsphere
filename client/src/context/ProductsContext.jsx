import { createContext, useContext, useEffect, useState } from 'react'
import { PRODUCTS } from '../data/products.js'
import { api } from '../utils/api.js'

const ProductsContext = createContext(null)

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([])

  useEffect(() => {
    let alive = true
    api('/products')
      .then((data) => alive && setProducts(data))
      .catch((err) => {
        console.warn('⚠️ API unreachable – using bundled sample products.', err.message)
        if (alive) setProducts(PRODUCTS)
      })
    return () => {
      alive = false
    }
  }, [])

  function getProduct(id) {
    return products.find((p) => p.id === id) || null
  }

  async function addProduct(payload) {
    const created = await api('/products', { method: 'POST', body: payload })
    setProducts((prev) => [created, ...prev])
    return created
  }

  async function updateProduct(id, patch) {
    const updated = await api(`/products/${id}`, { method: 'PUT', body: patch })
    setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)))
    return updated
  }

  async function deleteProduct(id) {
    await api(`/products/${id}`, { method: 'DELETE' })
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  async function resetProducts() {
    const fresh = await api('/admin/reset', { method: 'POST' })
    setProducts(fresh)
    return fresh
  }

  const value = {
    products,
    getProduct,
    addProduct,
    updateProduct,
    deleteProduct,
    resetProducts,
  }
  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
}

export function useProducts() {
  const ctx = useContext(ProductsContext)
  if (!ctx) throw new Error('useProducts must be used inside <ProductsProvider>')
  return ctx
}

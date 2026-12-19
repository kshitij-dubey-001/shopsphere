import { createContext, useContext, useEffect, useState } from 'react'
import { KEYS, load, save } from '../utils/storage.js'

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(() => load(KEYS.wishlist, []))

  useEffect(() => save(KEYS.wishlist, items), [items])

  function toggleWishlist(product) {
    const exists = items.some((i) => i.id === product.id)
    if (exists) {
      setItems((prev) => prev.filter((i) => i.id !== product.id))
      return false
    }
    setItems((prev) => [
      {
        id: product.id,
        name: product.name,
        brand: product.brand,

        image: product.image,
        thumb: product.thumb,
        category: product.category,
        price: product.price,
        oldPrice: product.oldPrice,
        countInStock: product.countInStock,
        rating: product.rating,
        numReviews: product.numReviews,
      },
      ...prev,
    ])
    return true
  }

  function removeFromWishlist(id) {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  function isLiked(id) {
    return items.some((i) => i.id === id)
  }

  const value = { items, toggleWishlist, removeFromWishlist, isLiked }
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used inside <WishlistProvider>')
  return ctx
}

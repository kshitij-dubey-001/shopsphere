import { createContext, useContext, useEffect, useState } from 'react'
import { KEYS, load, save } from '../utils/storage.js'

const CartContext = createContext(null)

function makeUid(productId, size) {
  return `${productId}__${size || 'default'}`
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() =>
    load(KEYS.cart, []).map((i) => ({ ...i, uid: i.uid || makeUid(i.id, i.size) })),
  )

  useEffect(() => save(KEYS.cart, items), [items])

  function addToCart(product, quantity = 1, size = null) {
    setItems((prev) => {
      const uid = makeUid(product.id, size)
      const existing = prev.find((i) => i.uid === uid)
      if (existing) {
        const nextQty = Math.min(existing.qty + quantity, product.countInStock)
        return prev.map((i) => (i.uid === uid ? { ...i, qty: nextQty } : i))
      }
      return [
        ...prev,
        {
          uid,
          id: product.id,
          name: product.name,
          brand: product.brand,

          image: product.image,
          thumb: product.thumb,
          category: product.category,
          size,
          price: product.price,
          oldPrice: product.oldPrice,
          countInStock: product.countInStock,
          qty: Math.min(quantity, product.countInStock),
        },
      ]
    })
  }

  function updateQuantity(uid, quantity) {
    setItems((prev) =>
      prev
        .map((i) =>
          i.uid === uid ? { ...i, qty: Math.max(0, Math.min(quantity, i.countInStock)) } : i,
        )
        .filter((i) => i.qty > 0),
    )
  }

  function removeFromCart(uid) {
    setItems((prev) => prev.filter((i) => i.uid !== uid))
  }

  function clearCart() {
    setItems([])
  }

  const itemCount = items.reduce((sum, i) => sum + i.qty, 0)
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const shipping = subtotal === 0 || subtotal >= 499 ? 0 : 49
  const total = subtotal + shipping

  const value = {
    items,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    itemCount,
    subtotal,
    shipping,
    total,
  }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}

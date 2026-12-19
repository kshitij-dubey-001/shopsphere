import { createContext, useContext, useState } from 'react'
import { api } from '../utils/api.js'

const OrdersContext = createContext(null)

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)

  async function fetchMyOrders() {
    setLoading(true)
    try {
      const data = await api('/orders/mine')
      setOrders(data)
      return data
    } finally {
      setLoading(false)
    }
  }

  async function fetchAllOrders() {
    setLoading(true)
    try {
      const data = await api('/orders') // admin JWT checked server-side
      setOrders(data)
      return data
    } finally {
      setLoading(false)
    }
  }

  async function createOrder(payload) {
    const order = await api('/orders', { method: 'POST', body: payload })
    setOrders((prev) => [order, ...prev])
    return order // includes the server-generated id → navigate to it
  }

  async function getOrder(id) {
    try {
      return await api(`/orders/${id}`)
    } catch {
      return null
    }
  }

  async function updateOrderStatus(id, status) {
    const updated = await api(`/orders/${id}/status`, { method: 'PATCH', body: { status } })
    setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)))
    return updated
  }

  const value = {
    orders,
    loading,
    fetchMyOrders,
    fetchAllOrders,
    createOrder,
    getOrder,
    updateOrderStatus,
  }
  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
}

export function useOrders() {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error('useOrders must be used inside <OrdersProvider>')
  return ctx
}

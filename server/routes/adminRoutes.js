import { Router } from 'express'
import Product from '../models/Product.js'
import User from '../models/User.js'
import Order, { ORDER_STATUSES } from '../models/Order.js'
import { protect, adminOnly } from '../middleware/auth.js'
import { seedProducts } from '../seed.js'

const router = Router()
router.use(protect, adminOnly) // apply to ALL routes in this file

router.get('/stats', async (req, res) => {
  try {
    const [productCount, customerCount, orders] = await Promise.all([
      Product.countDocuments(),
      User.countDocuments({ role: 'customer' }),
      Order.find().sort({ createdAt: -1 }).lean(),
    ])

    const sales = orders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + o.amount.total, 0)

    const statusCounts = Object.fromEntries(
      ORDER_STATUSES.map((s) => [s, orders.filter((o) => o.status === s).length]),
    )

    res.json({
      productCount,
      customerCount,
      orderCount: orders.length,
      sales,
      statusCounts,
      recentOrders: orders.slice(0, 5),
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/customers', async (req, res) => {
  try {
    const [users, orders] = await Promise.all([
      User.find({ role: 'customer' }).lean(),
      Order.find().lean(),
    ])

    const customers = users.map((u) => {
      const mine = orders.filter((o) => String(o.user) === String(u._id))
      return {
        id: String(u._id),
        name: u.name,
        email: u.email,
        phone: u.phone,
        createdAt: u.createdAt,
        orderCount: mine.length,
        spent: mine
          .filter((o) => o.status !== 'Cancelled')
          .reduce((sum, o) => sum + o.amount.total, 0),
      }
    })

    res.json(customers)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/reset', async (req, res) => {
  try {
    await seedProducts({ refresh: true })
    const products = await Product.find().lean()
    res.json(products)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router

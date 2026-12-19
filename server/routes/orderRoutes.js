import { Router } from 'express'
import crypto from 'node:crypto'
import Order, { ORDER_STATUSES } from '../models/Order.js'
import { protect, adminOnly } from '../middleware/auth.js'

const router = Router()

function makeOrderId() {
  return `SS-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`
}

router.post('/', protect, async (req, res) => {
  try {
    const { customer, address, items, amount, paymentMethod } = req.body

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty' })
    }
    if (!customer?.name || !customer?.email || !customer?.phone) {
      return res.status(400).json({ message: 'Customer details are required' })
    }
    if (!address?.line || !address?.city || !address?.state || !address?.pincode) {
      return res.status(400).json({ message: 'Delivery address is incomplete' })
    }
    if (!amount || typeof amount.total !== 'number') {
      return res.status(400).json({ message: 'Order total is missing' })
    }

    const order = await Order.create({
      id: makeOrderId(),
      user: req.user._id, // ownership for the GET check below
      customer,
      address,
      items,
      amount,
      paymentMethod: paymentMethod === 'mock' ? 'mock' : 'cod',
      status: 'Pending',
    })

    res.status(201).json(order)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.get('/mine', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 }).lean()
    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).lean()
    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findOne({ id: req.params.id }).lean()
    if (!order) return res.status(404).json({ message: 'Order not found' })

    const isOwner = String(order.user) === String(req.user._id)
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(404).json({ message: 'Order not found' })
    }
    res.json(order)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.patch('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body
    if (!ORDER_STATUSES.includes(status)) {
      return res.status(400).json({ message: `Invalid status. Use one of: ${ORDER_STATUSES.join(', ')}` })
    }
    const order = await Order.findOneAndUpdate({ id: req.params.id }, { status }, { new: true })
    if (!order) return res.status(404).json({ message: 'Order not found' })
    res.json(order)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router

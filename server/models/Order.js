import mongoose from 'mongoose'

export const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']

const orderSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // 'SS-1734…-ab12'
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  customer: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
  },
  address: {
    line: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
  },
  items: [
    {
      productId: String,
      name: String,
      image: String,
      size: { type: String, default: null },
      price: Number,
      qty: Number,
      _id: false, // items are plain rows, no own ids needed
    },
  ],
  amount: {
    subtotal: { type: Number, required: true },
    shipping: { type: Number, required: true },
    total: { type: Number, required: true },
  },
  paymentMethod: { type: String, enum: ['cod', 'mock'], default: 'cod' },
  status: { type: String, enum: ORDER_STATUSES, default: 'Pending' },
  createdAt: { type: Date, default: Date.now },
})

export default mongoose.model('Order', orderSchema)

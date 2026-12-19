import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  brand: { type: String, default: '' },
  category: { type: String, required: true },
  image: { type: String, default: '' }, // main photo (detail page)
  thumb: { type: String, default: '' }, // card thumbnail (if any)
  sizes: [String],
  price: { type: Number, required: true },
  oldPrice: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  countInStock: { type: Number, default: 0 },
  isBestSeller: { type: Boolean, default: false },
  isDeal: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  createdAt: { type: String }, // '2026-12-16' – used for "New arrivals"
  description: { type: String, default: '' },
  features: [String],
})

export default mongoose.model('Product', productSchema)

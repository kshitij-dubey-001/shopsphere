import './loadEnv.js'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import { connectDB } from './config/db.js'
import { seedProducts, ensureAdmin } from './seed.js'
import Product from './models/Product.js'
import authRoutes from './routes/authRoutes.js'
import productRoutes from './routes/productRoutes.js'
import orderRoutes from './routes/orderRoutes.js'
import adminRoutes from './routes/adminRoutes.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()

app.use(express.json()) // parse JSON bodies → req.body

app.get('/api/health', (req, res) => res.json({ ok: true }))
app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/admin', adminRoutes)

app.use('/api', (req, res) => res.status(404).json({ message: 'Route not found' }))

if (process.env.NODE_ENV === 'production') {
  const dist = path.join(__dirname, '..', 'client', 'dist')
  app.use(express.static(dist))
  app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')))
}

app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ message: err.message || 'Server error' })
})

const PORT = process.env.PORT || 5000

connectDB()
  .then(async () => {
    if ((await Product.countDocuments()) === 0) {
      await seedProducts()
    }
    await ensureAdmin() // demo admin exists exactly once
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 ShopSphere API on http://localhost:${PORT}`)
    })
  })
  .catch((err) => {
    console.error('Failed to start:', err.message)
    process.exit(1)
  })

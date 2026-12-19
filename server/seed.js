import './loadEnv.js'
import bcrypt from 'bcryptjs'
import { pathToFileURL } from 'node:url'
import Product from './models/Product.js'
import User from './models/User.js'
import { PRODUCTS } from '../client/src/data/products.js'

export const DEMO_ADMIN = {
  name: 'ShopSphere Admin',
  email: 'admin@shopsphere.com',
  password: 'admin123',
  phone: '9999999999',
  role: 'admin',
}

export async function seedProducts({ refresh = false } = {}) {
  for (const p of PRODUCTS) {
    const update = refresh ? { $set: p } : { $setOnInsert: p }
    await Product.updateOne({ id: p.id }, update, { upsert: true })
  }
  console.log(`🌱 Sample products ${refresh ? 'refreshed' : 'seeded'} (${PRODUCTS.length})`)
}

export async function ensureAdmin() {
  const exists = await User.findOne({ role: 'admin' })
  if (exists) return
  const hash = await bcrypt.hash(DEMO_ADMIN.password, 10)
  await User.create({ ...DEMO_ADMIN, password: hash })
  console.log(`👑 Demo admin created: ${DEMO_ADMIN.email} / ${DEMO_ADMIN.password}`)
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href
if (isMain) {
  const { default: mongoose } = await import('mongoose')
  const uri = process.env.MONGODB_URI
  if (!uri) {
    console.error('❌ MONGODB_URI is not set – copy .env.example to .env first.')
    process.exit(1)
  }
  await mongoose.connect(uri)
  await seedProducts({ refresh: true })
  await ensureAdmin()
  console.log('✅ Seed complete')
  await mongoose.disconnect()
}

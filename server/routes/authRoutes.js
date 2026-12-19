import { Router } from 'express'
import bcrypt from 'bcryptjs'
import User from '../models/User.js'
import { generateToken } from '../utils/generateToken.js'
import { protect } from '../middleware/auth.js'

const router = Router()

function safeUser(user) {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    createdAt: user.createdAt,
  }
}

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' })
    }
    if (String(password).length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' })
    }

    const cleanEmail = String(email).toLowerCase().trim()
    const exists = await User.findOne({ email: cleanEmail })
    if (exists) {
      return res.status(400).json({ message: 'An account with this email already exists' })
    }

    const hash = await bcrypt.hash(String(password), 10)
    const user = await User.create({ name, email: cleanEmail, password: hash, phone: phone || '' })

    res.status(201).json({ token: generateToken(user._id), user: safeUser(user) })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email: String(email || '').toLowerCase().trim() })

    const ok = user && (await bcrypt.compare(String(password || ''), user.password))
    if (!ok) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    res.json({ token: generateToken(user._id), user: safeUser(user) })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/me', protect, (req, res) => {
  res.json(safeUser(req.user))
})

router.put('/profile', protect, async (req, res) => {
  try {
    const { name, phone } = req.body
    if (name !== undefined) req.user.name = String(name).trim()
    if (phone !== undefined) req.user.phone = String(phone).trim()
    await req.user.save()
    res.json(safeUser(req.user))
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router

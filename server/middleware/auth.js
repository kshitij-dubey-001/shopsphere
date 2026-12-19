import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export async function protect(req, res, next) {
  try {
    const header = req.headers.authorization || ''
    if (!header.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Not authorised – no token provided' })
    }

    const decoded = jwt.verify(header.slice(7), process.env.JWT_SECRET)
    const user = await User.findById(decoded.id).select('-password') // never expose hash
    if (!user) {
      return res.status(401).json({ message: 'Not authorised – user no longer exists' })
    }

    req.user = user // everything downstream can trust this
    next()
  } catch {
    res.status(401).json({ message: 'Not authorised – token invalid or expired' })
  }
}

export function adminOnly(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' })
  }
  next()
}

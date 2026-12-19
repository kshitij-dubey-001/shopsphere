import jwt from 'jsonwebtoken'

export function generateToken(userId) {
  return jwt.sign({ id: String(userId) }, process.env.JWT_SECRET, {
    expiresIn: '7d', // token dies after 7 days → user logs in again
  })
}

import jwt from 'jsonwebtoken'
import { config } from '../config/config.js'
import { userModel } from '../models/user.model.js'

export function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, error: 'Unauthorized' })
    }

    const token = authHeader.substring(7)
    const decoded = jwt.verify(token, config.jwt.secret)
    
    const user = userModel.findById(decoded.userId)
    if (!user || !user.is_active) {
      return res.status(401).json({ success: false, error: 'Unauthorized' })
    }

    req.user = user
    next()
  } catch (error) {
    res.status(401).json({ success: false, error: 'Unauthorized' })
  }
}

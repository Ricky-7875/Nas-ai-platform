import { authService } from '../services/auth.service.js'
import { config } from '../config/config.js'

export const authController = {
  async register(req, res) {
    try {
      const { username, password, email } = req.body
      const user = await authService.register(username, password, email)
      res.json({ success: true, data: user })
    } catch (error) {
      res.status(400).json({ success: false, error: error.message })
    }
  },

  async login(req, res) {
    try {
      const { username, password } = req.body
      const result = await authService.login(username, password)
      res.json({ success: true, data: result })
    } catch (error) {
      res.status(401).json({ success: false, error: error.message })
    }
  },

  async logout(req, res) {
    res.json({ success: true, message: 'Logged out successfully' })
  },

  async getCurrentUser(req, res) {
    try {
      const user = req.user
      res.json({ success: true, data: user })
    } catch (error) {
      res.status(401).json({ success: false, error: 'Unauthorized' })
    }
  },
}

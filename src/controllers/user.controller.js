import { userModel } from '../models/user.model.js'

export const userController = {
  async getProfile(req, res) {
    try {
      const user = userModel.findById(req.user.id)
      if (!user) {
        return res.status(404).json({ success: false, error: 'User not found' })
      }
      const { password_hash, ...userData } = user
      res.json({ success: true, data: userData })
    } catch (error) {
      res.status(500).json({ success: false, error: error.message })
    }
  },

  async updateProfile(req, res) {
    try {
      const { email } = req.body
      const db = require('../config/db.js').getDatabase()
      db.prepare(`
        UPDATE users SET email = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `).run(email, req.user.id)
      
      const user = userModel.findById(req.user.id)
      const { password_hash, ...userData } = user
      res.json({ success: true, data: userData })
    } catch (error) {
      res.status(400).json({ success: false, error: error.message })
    }
  },

  async changePassword(req, res) {
    try {
      const { currentPassword, newPassword } = req.body
      const authService = require('../services/auth.service.js').authService
      await authService.changePassword(req.user.id, currentPassword, newPassword)
      res.json({ success: true, message: 'Password changed successfully' })
    } catch (error) {
      res.status(400).json({ success: false, error: error.message })
    }
  },
}

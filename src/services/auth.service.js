import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { userModel } from '../models/user.model.js'
import { config } from '../config/config.js'

export const authService = {
  async register(username, password, email) {
    const existingUser = userModel.findByUsername(username)
    if (existingUser) {
      throw new Error('Username already exists')
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = userModel.create(username, passwordHash, email)
    
    const { password_hash, ...userData } = user
    return userData
  },

  async login(username, password) {
    const user = userModel.findByUsername(username)
    if (!user || !user.is_active) {
      throw new Error('Invalid credentials')
    }

    const isValid = await bcrypt.compare(password, user.password_hash)
    if (!isValid) {
      throw new Error('Invalid credentials')
    }

    const token = jwt.sign(
      { userId: user.id, username: user.username },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn }
    )

    const { password_hash, ...userData } = user
    return { user: userData, token }
  },

  async changePassword(userId, currentPassword, newPassword) {
    const user = userModel.findById(userId)
    if (!user) {
      throw new Error('User not found')
    }

    const isValid = await bcrypt.compare(currentPassword, user.password_hash)
    if (!isValid) {
      throw new Error('Current password is incorrect')
    }

    const passwordHash = await bcrypt.hash(newPassword, 10)
    userModel.updatePassword(userId, passwordHash)
  },
}

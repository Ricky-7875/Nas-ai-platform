import bcrypt from 'bcrypt'
import { config } from '../config/config.js'

export const passwordUtil = {
  async hash(password) {
    return bcrypt.hash(password, 10)
  },

  async compare(password, hash) {
    return bcrypt.compare(password, hash)
  },

  isValidStrength(password) {
    const minLength = config.security.passwordMinLength
    const hasUpperCase = /[A-Z]/.test(password)
    const hasLowerCase = /[a-z]/.test(password)
    const hasNumbers = /\d/.test(password)
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password)

    return (
      password.length >= minLength &&
      hasUpperCase &&
      hasLowerCase &&
      hasNumbers &&
      hasSpecialChar
    )
  },
}

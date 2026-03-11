import jwt from 'jsonwebtoken'
import { config } from '../config/config.js'

export const jwtUtil = {
  sign(payload) {
    return jwt.sign(payload, config.jwt.secret, {
      expiresIn: config.jwt.expiresIn,
    })
  },

  verify(token) {
    return jwt.verify(token, config.jwt.secret)
  },

  decode(token) {
    return jwt.decode(token)
  },
}

import { getDatabase } from '../config/db.js'

export const userModel = {
  findById(id) {
    const db = getDatabase()
    return db.prepare('SELECT * FROM users WHERE id = ?').get(id)
  },

  findByUsername(username) {
    const db = getDatabase()
    return db.prepare('SELECT * FROM users WHERE username = ?').get(username)
  },

  create(username, passwordHash, email) {
    const db = getDatabase()
    const result = db.prepare(`
      INSERT INTO users (username, password_hash, email)
      VALUES (?, ?, ?)
    `).run(username, passwordHash, email)
    return this.findById(result.lastInsertRowid)
  },

  updatePassword(id, passwordHash) {
    const db = getDatabase()
    return db.prepare(`
      UPDATE users SET password_hash = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(passwordHash, id)
  },
}

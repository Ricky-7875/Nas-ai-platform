import { getDatabase } from '../config/db.js'

export const configModel = {
  findAll() {
    const db = getDatabase()
    return db.prepare('SELECT * FROM configs').all()
  },

  findByKey(key) {
    const db = getDatabase()
    return db.prepare('SELECT * FROM configs WHERE key = ?').get(key)
  },

  upsert(key, value, type, description) {
    const db = getDatabase()
    const existing = this.findByKey(key)
    if (existing) {
      return db.prepare(`
        UPDATE configs SET value = ?, type = ?, description = ?, updated_at = CURRENT_TIMESTAMP
        WHERE key = ?
      `).run(value, type, description, key)
    } else {
      return db.prepare(`
        INSERT INTO configs (key, value, type, description)
        VALUES (?, ?, ?, ?)
      `).run(key, value, type, description)
    }
  },

  delete(key) {
    const db = getDatabase()
    return db.prepare('DELETE FROM configs WHERE key = ?').run(key)
  },
}

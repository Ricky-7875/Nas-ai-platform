import { getDatabase } from '../config/db.js'

export const appModel = {
  findAll() {
    const db = getDatabase()
    return db.prepare('SELECT * FROM apps ORDER BY sort_order').all()
  },

  findById(id) {
    const db = getDatabase()
    return db.prepare('SELECT * FROM apps WHERE id = ?').get(id)
  },

  create(data) {
    const db = getDatabase()
    const result = db.prepare(`
      INSERT INTO apps (name, description, icon_url, url, category, sort_order)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(data.name, data.description, data.icon_url, data.url, data.category, data.sort_order || 0)
    return this.findById(result.lastInsertRowid)
  },

  update(id, data) {
    const db = getDatabase()
    return db.prepare(`
      UPDATE apps SET
        name = ?, description = ?, icon_url = ?, url = ?,
        is_enabled = ?, sort_order = ?, category = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(data.name, data.description, data.icon_url, data.url, data.is_enabled, data.sort_order, data.category, id)
  },

  delete(id) {
    const db = getDatabase()
    return db.prepare('DELETE FROM apps WHERE id = ?').run(id)
  },

  toggleStatus(id, isEnabled) {
    const db = getDatabase()
    return db.prepare(`
      UPDATE apps SET is_enabled = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(isEnabled, id)
  },
}

import { getDatabase } from '../config/db.js'

export const sessionModel = {
  findById(sid) {
    const db = getDatabase()
    return db.prepare('SELECT * FROM sessions WHERE sid = ?').get(sid)
  },

  create(sid, sess, expired) {
    const db = getDatabase()
    return db.prepare(`
      INSERT OR REPLACE INTO sessions (sid, sess, expired)
      VALUES (?, ?, ?)
    `).run(sid, JSON.stringify(sess), expired)
  },

  delete(sid) {
    const db = getDatabase()
    return db.prepare('DELETE FROM sessions WHERE sid = ?').run(sid)
  },

  deleteExpired() {
    const db = getDatabase()
    return db.prepare('DELETE FROM sessions WHERE expired < CURRENT_TIMESTAMP').run()
  },
}

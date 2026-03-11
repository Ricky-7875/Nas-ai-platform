import { appService } from '../services/app.service.js'

export const appsController = {
  async getAll(req, res) {
    try {
      const apps = await appService.getAll()
      res.json({ success: true, data: apps })
    } catch (error) {
      res.status(500).json({ success: false, error: error.message })
    }
  },

  async getById(req, res) {
    try {
      const app = await appService.getById(req.params.id)
      if (!app) {
        return res.status(404).json({ success: false, error: 'App not found' })
      }
      res.json({ success: true, data: app })
    } catch (error) {
      res.status(500).json({ success: false, error: error.message })
    }
  },

  async create(req, res) {
    try {
      const app = await appService.create(req.body)
      res.status(201).json({ success: true, data: app })
    } catch (error) {
      res.status(400).json({ success: false, error: error.message })
    }
  },

  async update(req, res) {
    try {
      const app = await appService.update(req.params.id, req.body)
      res.json({ success: true, data: app })
    } catch (error) {
      res.status(400).json({ success: false, error: error.message })
    }
  },

  async delete(req, res) {
    try {
      await appService.delete(req.params.id)
      res.json({ success: true, message: 'App deleted' })
    } catch (error) {
      res.status(500).json({ success: false, error: error.message })
    }
  },

  async toggleStatus(req, res) {
    try {
      const { enabled } = req.body
      await appService.toggleStatus(req.params.id, enabled)
      res.json({ success: true, message: `App ${enabled ? 'enabled' : 'disabled'}` })
    } catch (error) {
      res.status(500).json({ success: false, error: error.message })
    }
  },
}

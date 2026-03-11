import { appModel } from '../models/app.model.js'

export const appService = {
  async getAll() {
    return appModel.findAll()
  },

  async getById(id) {
    return appModel.findById(id)
  },

  async create(data) {
    return appModel.create(data)
  },

  async update(id, data) {
    appModel.update(id, data)
    return appModel.findById(id)
  },

  async delete(id) {
    return appModel.delete(id)
  },

  async toggleStatus(id, enabled) {
    return appModel.toggleStatus(id, enabled)
  },
}

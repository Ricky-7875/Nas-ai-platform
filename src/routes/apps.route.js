import { Router } from 'express'
import { appsController } from '../controllers/apps.controller.js'
import { authMiddleware } from '../middleware/auth.middleware.js'

const router = Router()

router.get('/', authMiddleware, appsController.getAll)
router.get('/:id', authMiddleware, appsController.getById)
router.post('/', authMiddleware, appsController.create)
router.put('/:id', authMiddleware, appsController.update)
router.delete('/:id', authMiddleware, appsController.delete)
router.put('/:id/status', authMiddleware, appsController.toggleStatus)

export default router

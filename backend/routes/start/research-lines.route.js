import { Router } from 'express'
import { ResearchLineController } from '../../controllers/start/research-lines.controller.js'
import { verifyAuthToken } from '../../middlewares/auth.middleware.js'

export const createResearchLineRouter = ({ ResearchLineModel }) => {
  const researchLineRouter = Router()
  const researchLineController = new ResearchLineController(ResearchLineModel)

  // Públicas
  researchLineRouter.get('/public', researchLineController.getPublicActive)
  researchLineRouter.get('/:id', researchLineController.getById)

  // Administrativas Protegidas
  researchLineRouter.get('/admin/all', verifyAuthToken, researchLineController.getAllAdmin)
  researchLineRouter.post('/', verifyAuthToken, researchLineController.create)
  researchLineRouter.patch('/:id', verifyAuthToken, researchLineController.update)
  researchLineRouter.delete('/:id', verifyAuthToken, researchLineController.delete)
  researchLineRouter.patch('/toggle/:id', verifyAuthToken, researchLineController.toggleStatus)

  return researchLineRouter
} 
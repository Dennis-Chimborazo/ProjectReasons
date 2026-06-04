import { Router } from 'express'
import { SpecificObjectiveController } from '../../controllers/start/specific-objetive.controller.js'
import { verifyAuthToken } from '../../middlewares/auth.middleware.js'

export const createSpecificObjectiveRouter = ({ SpecificObjectiveModel }) => {
  const objectiveRouter = Router()
  const specificObjectiveController = new SpecificObjectiveController(SpecificObjectiveModel)

  // Públicas
  objectiveRouter.get('/public', specificObjectiveController.getPublicActive)
  objectiveRouter.get('/:id', specificObjectiveController.getById)

  // Administrativas Protegidas
  objectiveRouter.get('/admin/all', verifyAuthToken, specificObjectiveController.getAllAdmin)
  objectiveRouter.post('/', verifyAuthToken, specificObjectiveController.create)
  objectiveRouter.patch('/:id', verifyAuthToken, specificObjectiveController.update)
  objectiveRouter.delete('/:id', verifyAuthToken, specificObjectiveController.delete)
  objectiveRouter.patch('/toggle/:id', verifyAuthToken, specificObjectiveController.toggleStatus)

  return objectiveRouter
}
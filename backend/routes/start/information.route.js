import { Router } from 'express'
import multer from 'multer'
import { InformationController } from '../../controllers/start/information.controller.js'
import { verifyAuthToken } from '../../middlewares/auth.middleware.js'

const upload = multer({storage: multer.memoryStorage()})

export const createInformationRouter = ({ InformationModel }) => {
  const informationRouter = Router()
  const informationController = new InformationController(InformationModel)

  // Públicas
  informationRouter.get('/public', informationController.getPublicActive)
  informationRouter.get('/:id', informationController.getById)

  // Administrativas protegidas
  informationRouter.get('/admin/all',verifyAuthToken,informationController.getAllAdmin)
  informationRouter.post('/',verifyAuthToken,upload.single('image'),informationController.create)
  informationRouter.patch('/:id',verifyAuthToken,upload.single('image'),informationController.update)
  informationRouter.delete('/:id',verifyAuthToken,informationController.delete)
  informationRouter.patch('/toggle/:id',verifyAuthToken,informationController.toggleStatus)

  return informationRouter
}
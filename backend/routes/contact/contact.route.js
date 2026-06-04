import { Router } from 'express'
import { ContactController } from '../../controllers/contact/contact.controller.js'
import { verifyAuthToken } from '../../middlewares/auth.middleware.js'

export const createContactRouter = ({ ContactModel }) => {
  const contactRouter = Router()
  const contactController = new ContactController(ContactModel)

  // Ruta Pública (Formulario Web)
  contactRouter.post('/', contactController.create)

  // Rutas Administrativas Protegidas (Buzón de Entrada Interno)
  contactRouter.get('/admin/all', verifyAuthToken, contactController.getAllAdmin)
  contactRouter.get('/:id', verifyAuthToken, contactController.getById)
  contactRouter.patch('/:id', verifyAuthToken, contactController.updateStatus)
  contactRouter.patch('/toggle/:id', verifyAuthToken, contactController.toggleStatus)

  return contactRouter
}
import { Router } from 'express'
import { NetworkLinkController } from '../../controllers/members/netwok-link.controller.js'
import { verifyAuthToken } from '../../middlewares/auth.middleware.js'

export const createNetworkLinkRouter = ({ NetworkLinkModel }) => {
  const router = Router()
  const controller = new NetworkLinkController(NetworkLinkModel)

  // 🔐 Rutas Administrativas Protegidas para control unitario
  router.get('/', verifyAuthToken, controller.getAll)
  router.get('/member/:memberId', verifyAuthToken, controller.getByMember)
  router.patch('/:id', verifyAuthToken, controller.update)
  router.delete('/:id', verifyAuthToken, controller.delete)

  return router
}
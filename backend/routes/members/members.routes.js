import { Router } from 'express'
import { MemberController } from '../../controllers/members/members.controller.js'
import { verifyAuthToken } from '../../middlewares/auth.middleware.js'
import multer from 'multer'

const upload = multer({ storage: multer.memoryStorage() })

export const createMemberRouter = ({ MemberModel }) => {
  const memberRouter = Router()
  const memberController = new MemberController(MemberModel)

  // 🌍 Endpoints Públicos
  memberRouter.get('/public', memberController.getPublicActive)
  memberRouter.get('/public/:id', memberController.getById)

  // 🔐 Endpoints Administrativos Protegidos
  memberRouter.get('/admin/all', verifyAuthToken, memberController.getAllAdmin)
  memberRouter.post('/', verifyAuthToken, upload.single('image'), memberController.create)
  memberRouter.patch('/:id', verifyAuthToken, upload.single('image'), memberController.update)
  memberRouter.delete('/:id', verifyAuthToken, memberController.delete)
  memberRouter.patch('/toggle/:id', verifyAuthToken, memberController.toggleStatus)

  return memberRouter
}
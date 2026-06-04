import { Router } from 'express'
import { UserController } from '../../controllers/user/user.controller.js'
// import { verifyAuthToken } from '../../middlewares/auth.middleware.js'

export const createUserRouter = ({ UserModel }) => {
  const userRouter = Router()
  const userController = new UserController(UserModel)

//   informationRouter.delete('/:id', verifyAuthToken, informationController.delete)
  userRouter.get('/', userController.getAll)
  userRouter.post('/register', userController.create)
  userRouter.post('/login', userController.login)
  userRouter.patch('/update-password/:id', userController.updatePassword)

  return userRouter
}
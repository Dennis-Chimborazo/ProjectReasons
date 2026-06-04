import { Router } from 'express'
import { ArticleController } from '../../controllers/articles/articles.controller.js'
import { verifyAuthToken } from '../../middlewares/auth.middleware.js' 
import multer from 'multer' 

const upload = multer({ storage: multer.memoryStorage() })

export const createArticleRouter = ({ ArticleModel }) => {
  const articleRouter = Router()
  const articleController = new ArticleController(ArticleModel)

  // 🌍 Rutas Públicas (MainLayout)
  articleRouter.get('/public', articleController.getPublicActive)
  articleRouter.get('/public/:id', articleController.getById)

  // 🔐 Rutas de Administración (AdminLayout - Protegidas)
  articleRouter.get('/admin/all', verifyAuthToken, articleController.getAllAdmin)
  articleRouter.post('/', verifyAuthToken, upload.single('image'), articleController.create)
  articleRouter.patch('/:id', verifyAuthToken, upload.single('image'), articleController.update)
  articleRouter.delete('/:id', verifyAuthToken, articleController.delete)
  articleRouter.patch('/toggle/:id', verifyAuthToken, articleController.toggleStatus)

  return articleRouter
}
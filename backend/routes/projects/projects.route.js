import { Router } from 'express'
import { ProjectController } from '../../controllers/projects/projects.controller.js'
import { verifyAuthToken } from '../../middlewares/auth.middleware.js' // Middleware HttpOnly JWT
import multer from 'multer' 

// Configuración básica para guardar temporalmente en memoria
const upload = multer({ storage: multer.memoryStorage() })

export const createProjectRouter = ({ ProjectModel }) => {
  const projectRouter = Router()
  const projectController = new ProjectController(ProjectModel)

  // 🌍 Rutas Públicas (Usadas en tu MainLayout)
  projectRouter.get('/public', projectController.getPublicActive)
  projectRouter.get('/public/:id', projectController.getById)

  // 🔐 Rutas de Administración (Usadas en tu AdminLayout - Protegidas)
  projectRouter.get('/admin/all', verifyAuthToken, projectController.getAllAdmin)
  projectRouter.post('/', verifyAuthToken,upload.single('image'), projectController.create)
  projectRouter.patch('/:id', verifyAuthToken,upload.single('image'), projectController.update)
  projectRouter.delete('/:id', verifyAuthToken, projectController.delete)
  projectRouter.patch('/toggle/:id', verifyAuthToken, projectController.toggleStatus)

  return projectRouter
}
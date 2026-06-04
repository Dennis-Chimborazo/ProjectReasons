import {
  validateProject,
  validateUpdateProject
} from '../../schemas/projects/project.validate.js'

export class ProjectController {
  constructor(ProjectModel) {
    this.ProjectModel = ProjectModel
  }

  create = async (req, res) => {
  try {
    const result = validateProject(req.body)

    if (!result.success) {
      // 🚀 Enviamos un array estructurado de errores o el primer error detallado
      return res.status(400).json({
        validationErrors: result.error.issues.map(e => ({
          field: e.path[0],
          message: e.message
        }))
      })
    }

    const newProject = await this.ProjectModel.create({
      input: result.data,
      file: req.file
    })

    return res.status(201).json(newProject)
  } catch (error) {
    console.error('❌ Error en ProjectController.create:', error)
    return res.status(500).json({ error: error.message })
  }
}

  getPublicActive = async (req, res) => {
    try {
      const { page = 1, limit = 10 } = req.query

      const result = await this.ProjectModel.getAll(
        { is_active: true },
        page,
        limit
      )

      return res.json(result)
    } catch (error) {
      console.error('❌ Error en ProjectController.getPublicActive:', error)

      return res.status(500).json({
        error: error.message
      })
    }
  }

 getAllAdmin = async (req, res) => {
    try {
      // Extraemos los filtros enviados por la URL query strings
      const { page = 1, limit = 10, search = '', is_active = '' } = req.query

      const filters = {
        search,
        is_active
      }

      // Pasamos el objeto 'filters' en lugar de enviar un objeto vacío
      const result = await this.ProjectModel.getAll(filters, page, limit)

      return res.json(result)
    } catch (error) {
      console.error('❌ Error en ProjectController.getAllAdmin:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  getById = async (req, res) => {
    try {
      const { id } = req.params

      const project = await this.ProjectModel.getById({ id })

      if (!project) {
        return res.status(404).json({
          error: 'Project not found'
        })
      }

      return res.json(project)
    } catch (error) {
      console.error('❌ Error en ProjectController.getById:', error)

      return res.status(500).json({
        error: error.message
      })
    }
  }

  update = async (req, res) => {
    try {
      const { id } = req.params

      const result = validateUpdateProject(req.body)

      if (!result.success) {
        return res.status(400).json({
          error: result.error.issues.map(e => e.message).join(', ')
        })
      }

      const updatedProject = await this.ProjectModel.update({
        id,
        input: result.data,
        file: req.file
      })

      if (!updatedProject) {
        return res.status(404).json({
          error: 'Project not found'
        })
      }

      return res.json({
        message: 'Project updated successfully',
        project: updatedProject
      })
    } catch (error) {
      console.error('❌ Error en ProjectController.update:', error)

      return res.status(500).json({
        error: error.message
      })
    }
  }

  delete = async (req, res) => {
    try {
      const { id } = req.params

      const success = await this.ProjectModel.deleteLogical({ id })

      if (!success) {
        return res.status(404).json({
          error: 'Project not found'
        })
      }

      return res.json({
        message: 'Project deactivated successfully'
      })
    } catch (error) {
      console.error('❌ Error en ProjectController.delete:', error)

      return res.status(500).json({
        error: error.message
      })
    }
  }

  toggleStatus = async (req, res) => {
    try {
      const { id } = req.params // Recibe el ID de la URL (ej: /api/projects/:id/toggle)

      // Invocar el método del modelo
      const updatedProject = await this.ProjectModel.toggleStatus(id)

      // Responder con un mensaje claro y el estado actual del proyecto
      return res.status(200).json({
        message: `El estado del proyecto cambió con éxito a: ${updatedProject.is_active ? 'Activo' : 'Inactivo'}`,
        project: updatedProject
      })
    } catch (error) {
      console.error('❌ Error en ProjectController.toggleStatus:', error)

      // Si es nuestro error 404 controlado del modelo
      if (error.status === 404) {
        return res.status(404).json({ error: error.message })
      }

      // Errores internos imprevistos del servidor
      return res.status(500).json({
        error: 'Error interno del servidor al cambiar el estado del proyecto.'
      })
    }
  }
}
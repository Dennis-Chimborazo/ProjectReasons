import { validateArticle, validateUpdateArticle } from '../../schemas/articles/article.validate.js'

export class ArticleController {
  constructor(ArticleModel) {
    this.ArticleModel = ArticleModel
  }

  create = async (req, res) => {
    try {
      const result = validateArticle(req.body)

      if (!result.success) {
        return res.status(400).json({
          validationErrors: result.error.issues.map(e => ({
            field: e.path[0],
            message: e.message
          }))
        })
      }

      const newArticle = await this.ArticleModel.create({
        input: result.data,
        file: req.file
      })

      return res.status(201).json(newArticle)
    } catch (error) {
      console.error('❌ Error en ArticleController.create:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  getPublicActive = async (req, res) => {
    try {
      const { page = 1, limit = 10 } = req.query

      const result = await this.ArticleModel.getAll(
        { is_active: true },
        page,
        limit
      )

      return res.json(result)
    } catch (error) {
      console.error('❌ Error en ArticleController.getPublicActive:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  getAllAdmin = async (req, res) => {
    try {
      const { page = 1, limit = 10, search = '', is_active = '' } = req.query

      const filters = {
        search,
        is_active
      }

      const result = await this.ArticleModel.getAll(filters, page, limit)

      return res.json(result)
    } catch (error) {
      console.error('❌ Error en ArticleController.getAllAdmin:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  getById = async (req, res) => {
    try {
      const { id } = req.params

      const article = await this.ArticleModel.getById({ id })

      if (!article) {
        return res.status(404).json({ error: 'Article not found' })
      }

      return res.json(article)
    } catch (error) {
      console.error('❌ Error en ArticleController.getById:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  update = async (req, res) => {
    try {
      const { id } = req.params

      const result = validateUpdateArticle(req.body)

      if (!result.success) {
        return res.status(400).json({
          error: result.error.issues.map(e => e.message).join(', ')
        })
      }

      const updatedArticle = await this.ArticleModel.update({
        id,
        input: result.data,
        file: req.file
      })

      if (!updatedArticle) {
        return res.status(404).json({ error: 'Article not found' })
      }

      return res.json({
        message: 'Article updated successfully',
        article: updatedArticle
      })
    } catch (error) {
      console.error('❌ Error en ArticleController.update:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  delete = async (req, res) => {
    try {
      const { id } = req.params

      const success = await this.ArticleModel.deleteLogical({ id })

      if (!success) {
        return res.status(404).json({ error: 'Article not found' })
      }

      return res.json({ message: 'Article deactivated successfully' })
    } catch (error) {
      console.error('❌ Error en ArticleController.delete:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  toggleStatus = async (req, res) => {
    try {
      const { id } = req.params

      const updatedArticle = await this.ArticleModel.toggleStatus(id)

      return res.status(200).json({
        message: `El estado del artículo cambió con éxito a: ${updatedArticle.is_active ? 'Activo' : 'Inactivo'}`,
        article: updatedArticle
      })
    } catch (error) {
      console.error('❌ Error en ArticleController.toggleStatus:', error)

      if (error.status === 404) {
        return res.status(404).json({ error: error.message })
      }

      return res.status(500).json({
        error: 'Error interno del servidor al cambiar el estado del artículo.'
      })
    }
  }
}
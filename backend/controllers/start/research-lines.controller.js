import { validateResearchLine, validatePartialResearchLine } from '../../schemas/start/research-lines/researchLine.validate.js'

export class ResearchLineController {
  constructor (ResearchLineModel) {
    this.ResearchLineModel = ResearchLineModel
  }

  getPublicActive = async (req, res) => {
    try {
      const { page = 1, limit = 10, informationId } = req.query
      const result = await this.ResearchLineModel.getAll({ is_active: true, informationId }, page, limit)
      return res.json(result)
    } catch (error) {
      return res.status(500).json({ error: error.message })
    }
  }

  getAllAdmin = async (req, res) => {
    try {
      const { page = 1, limit = 10, search = '', is_active = '', informationId } = req.query
      const result = await this.ResearchLineModel.getAll({ search, is_active, informationId }, page, limit)
      return res.json(result)
    } catch (error) {
      return res.status(500).json({ error: error.message })
    }
  }

  getById = async (req, res) => {
    try {
      const { id } = req.params
      const line = await this.ResearchLineModel.getById({ id })
      if (!line) return res.status(404).json({ error: 'Research line not found' })
      return res.json(line)
    } catch (error) {
      return res.status(500).json({ error: error.message })
    }
  }

  create = async (req, res) => {
    try {
      const result = validateResearchLine(req.body)
      if (!result.success) {
        return res.status(400).json({
          validationErrors: result.error.issues.map(e => ({ field: e.path[0], message: e.message }))
        })
      }
      const newLine = await this.ResearchLineModel.create({ input: result.data })
      return res.status(201).json(newLine)
    } catch (error) {
      return res.status(500).json({ error: error.message })
    }
  }

  update = async (req, res) => {
    try {
      const { id } = req.params
      const result = validatePartialResearchLine(req.body)
      if (!result.success) {
        return res.status(400).json({ error: result.error.issues.map(e => e.message).join(', ') })
      }
      const updated = await this.ResearchLineModel.update({ id, input: result.data })
      if (!updated) return res.status(404).json({ error: 'Research line not found' })
      return res.json(updated)
    } catch (error) {
      return res.status(500).json({ error: error.message })
    }
  }

  delete = async (req, res) => {
    try {
      const { id } = req.params
      const deleted = await this.ResearchLineModel.delete({ id })
      if (!deleted) return res.status(404).json({ error: 'Research line not found' })
      return res.json({ message: 'Research line deactivated successfully' })
    } catch (error) {
      return res.status(500).json({ error: error.message })
    }
  }

  toggleStatus = async (req, res) => {
    try {
      const { id } = req.params
      const updated = await this.ResearchLineModel.toggleStatus(id)
      return res.status(200).json({
        message: `Línea de investigación cambió a: ${updated.is_active ? 'Activo' : 'Inactivo'}`,
        researchLine: updated
      })
    } catch (error) {
      if (error.status === 404) return res.status(404).json({ error: error.message })
      return res.status(500).json({ error: 'Error interno.' })
    }
  }
}
import { validateObjective, validatePartialObjective } from '../../schemas/start/specific-objetive/specific-objetive.validate.js'

export class SpecificObjectiveController {
  constructor (SpecificObjectiveModel) {
    this.SpecificObjectiveModel = SpecificObjectiveModel
  }

  getPublicActive = async (req, res) => {
    try {
      const { page = 1, limit = 10, informationId } = req.query
      const result = await this.SpecificObjectiveModel.getAll({ is_active: true, informationId }, page, limit)
      return res.json(result)
    } catch (error) {
      return res.status(500).json({ error: error.message })
    }
  }

  getAllAdmin = async (req, res) => {
    try {
      const { page = 1, limit = 10, search = '', is_active = '', informationId } = req.query
      const result = await this.SpecificObjectiveModel.getAll({ search, is_active, informationId }, page, limit)
      return res.json(result)
    } catch (error) {
      return res.status(500).json({ error: error.message })
    }
  }

  getById = async (req, res) => {
    try {
      const { id } = req.params
      const objective = await this.SpecificObjectiveModel.getById({ id })
      if (!objective) return res.status(404).json({ error: 'Specific objective not found' })
      return res.json(objective)
    } catch (error) {
      return res.status(500).json({ error: error.message })
    }
  }

  create = async (req, res) => {
    try {
      const result = validateObjective(req.body)
      if (!result.success) {
        return res.status(400).json({
          validationErrors: result.error.issues.map(e => ({ field: e.path[0], message: e.message }))
        })
      }
      const newObjective = await this.SpecificObjectiveModel.create({ input: result.data })
      return res.status(201).json(newObjective)
    } catch (error) {
      return res.status(500).json({ error: error.message })
    }
  }

  update = async (req, res) => {
    try {
      const { id } = req.params
      const result = validatePartialObjective(req.body)
      if (!result.success) {
        return res.status(400).json({ error: result.error.issues.map(e => e.message).join(', ') })
      }
      const updated = await this.SpecificObjectiveModel.update({ id, input: result.data })
      if (!updated) return res.status(404).json({ error: 'Specific objective not found' })
      return res.json(updated)
    } catch (error) {
      return res.status(500).json({ error: error.message })
    }
  }

  delete = async (req, res) => {
    try {
      const { id } = req.params
      const deleted = await this.SpecificObjectiveModel.delete({ id })
      if (!deleted) return res.status(404).json({ error: 'Specific objective not found' })
      return res.json({ message: 'Specific objective deactivated successfully' })
    } catch (error) {
      return res.status(500).json({ error: error.message })
    }
  }

  toggleStatus = async (req, res) => {
    try {
      const { id } = req.params
      const updated = await this.SpecificObjectiveModel.toggleStatus(id)
      return res.status(200).json({
        message: `Objetivo específico cambió a: ${updated.is_active ? 'Activo' : 'Inactivo'}`,
        specificObjective: updated
      })
    } catch (error) {
      if (error.status === 404) return res.status(404).json({ error: error.message })
      return res.status(500).json({ error: 'Error interno.' })
    }
  }
}
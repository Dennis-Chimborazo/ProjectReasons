import {
  validateInformation,
  validatePartialInformation
} from '../../schemas/start/information/information.validate.js'

export class InformationController {
  constructor (InformationModel) {
    this.InformationModel = InformationModel
  }

  getPublicActive = async (req, res) => {
    try {
      const { page = 1, limit = 10 } = req.query

      const result = await this.InformationModel.getAll(
        { is_active: true },
        page,
        limit
      )

      return res.json(result)
    } catch (error) {
      console.error('❌ Error en InformationController.getPublicActive:', error)

      return res.status(500).json({
        error: error.message
      })
    }
  }

  getAllAdmin = async (req, res) => {
    try {
      const {
        page = 1,
        limit = 10,
        search = '',
        is_active = ''
      } = req.query

      const result = await this.InformationModel.getAll(
        { search, is_active },
        page,
        limit
      )

      return res.json(result)
    } catch (error) {
      console.error('❌ Error en InformationController.getAllAdmin:', error)

      return res.status(500).json({
        error: error.message
      })
    }
  }

  getById = async (req, res) => {
    try {
      const { id } = req.params

      const record = await this.InformationModel.getById({ id })

      if (!record) {
        return res.status(404).json({
          error: 'Information block not found'
        })
      }

      return res.json(record)
    } catch (error) {
      console.error('❌ Error en InformationController.getById:', error)

      return res.status(500).json({
        error: error.message
      })
    }
  }

  create = async (req, res) => {
    try {
      const result = validateInformation(req.body)

      if (!result.success) {
        return res.status(400).json({
          validationErrors: result.error.issues.map(e => ({
            field: e.path[0],
            message: e.message
          }))
        })
      }

      const newRecord = await this.InformationModel.create({
        input: result.data,
        file: req.file
      })

      return res.status(201).json(newRecord)
    } catch (error) {
      console.error('❌ Error en InformationController.create:', error)

      return res.status(500).json({
        error: error.message
      })
    }
  }

  update = async (req, res) => {
    try {
      const { id } = req.params

      const result = validatePartialInformation(req.body)

      if (!result.success) {
        return res.status(400).json({
          validationErrors: result.error.issues.map(e => ({
            field: e.path[0],
            message: e.message
          }))
        })
      }

      const updatedRecord = await this.InformationModel.update({
        id,
        input: result.data,
        file: req.file
      })

      if (!updatedRecord) {
        return res.status(404).json({
          error: 'Information block not found'
        })
      }

      return res.json({
        message: 'Information block updated successfully',
        information: updatedRecord
      })
    } catch (error) {
      console.error('❌ Error en InformationController.update:', error)

      return res.status(500).json({
        error: error.message
      })
    }
  }

  delete = async (req, res) => {
    try {
      const { id } = req.params

      const deleted = await this.InformationModel.delete({ id })

      if (!deleted) {
        return res.status(404).json({
          error: 'Information block not found'
        })
      }

      return res.json({
        message: 'Information block deactivated successfully'
      })
    } catch (error) {
      console.error('❌ Error en InformationController.delete:', error)

      return res.status(500).json({
        error: error.message
      })
    }
  }

  toggleStatus = async (req, res) => {
    try {
      const { id } = req.params

      const updated = await this.InformationModel.toggleStatus(id)

      return res.status(200).json({
        message: `Estado de información cambiado con éxito a: ${
          updated.is_active ? 'Activo' : 'Inactivo'
        }`,
        information: updated
      })
    } catch (error) {
      console.error('❌ Error en InformationController.toggleStatus:', error)

      if (error.status === 404) {
        return res.status(404).json({
          error: error.message
        })
      }

      return res.status(500).json({
        error: 'Error interno del servidor.'
      })
    }
  }
}
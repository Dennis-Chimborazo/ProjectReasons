import { validateMember, validateUpdateMember } from '../../schemas/members/members/member.validate.js'

export class MemberController {
  constructor (MemberModel) {
    this.MemberModel = MemberModel
  }

  create = async (req, res) => {
    try {
      const result = validateMember(req.body)
      if (!result.success) {
        return res.status(400).json({
          validationErrors: result.error.issues.map(e => ({
            field: e.path[0],
            message: e.message
          }))
        })
      }

      const newMember = await this.MemberModel.create({
        input: result.data,
        file: req.file
      })
      return res.status(201).json(newMember)
    } catch (error) {
      console.error('❌ Error en MemberController.create:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  getPublicActive = async (req, res) => {
    try {
      const { page = 1, limit = 10 } = req.query
      const result = await this.MemberModel.getAll({ is_active: true }, page, limit)
      return res.json(result)
    } catch (error) {
      console.error('❌ Error en MemberController.getPublicActive:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  getAllAdmin = async (req, res) => {
    try {
      const { page = 1, limit = 10, search = '', is_active = '' } = req.query
      const filters = { search, is_active }
      const result = await this.MemberModel.getAll(filters, page, limit)
      return res.json(result)
    } catch (error) {
      console.error('❌ Error en MemberController.getAllAdmin:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  getById = async (req, res) => {
    try {
      const { id } = req.params
      const member = await this.MemberModel.getById({ id })
      if (!member) return res.status(404).json({ error: 'Member not found' })
      return res.json(member)
    } catch (error) {
      console.error('❌ Error en MemberController.getById:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  update = async (req, res) => {
    try {
      const { id } = req.params
      const result = validateUpdateMember(req.body)

      if (!result.success) {
        return res.status(400).json({
          error: result.error.issues.map(e => e.message).join(', ')
        })
      }

      const updated = await this.MemberModel.update({ id, input: result.data, file: req.file })
      if (!updated) return res.status(404).json({ error: 'Member not found' })

      return res.json({ message: 'Member updated successfully', member: updated })
    } catch (error) {
      console.error('❌ Error en MemberController.update:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  delete = async (req, res) => {
    try {
      const { id } = req.params
      const success = await this.MemberModel.deleteLogical({ id })
      if (!success) return res.status(404).json({ error: 'Member not found' })

      return res.json({ message: 'Member deactivated successfully' })
    } catch (error) {
      console.error('❌ Error en MemberController.delete:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  toggleStatus = async (req, res) => {
    try {
      const { id } = req.params
      const updatedMember = await this.MemberModel.toggleStatus(id)
      return res.status(200).json({
        message: `El estado del miembro cambió con éxito a: ${updatedMember.is_active ? 'Activo' : 'Inactivo'}`,
        member: updatedMember
      })
    } catch (error) {
      console.error('❌ Error en MemberController.toggleStatus:', error)
      if (error.status === 404) return res.status(404).json({ error: error.message })
      return res.status(500).json({ error: 'Error interno del servidor.' })
    }
  }
}
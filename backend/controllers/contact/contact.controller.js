import { validateContact, validateUpdateContact } from '../../schemas/contact/contact.validate.js'

export class ContactController {
  constructor (ContactModel) {
    this.ContactModel = ContactModel
  }

  create = async (req, res) => {
    try {
      const result = validateContact(req.body)
      if (!result.success) {
        return res.status(400).json({
          validationErrors: result.error.issues.map(e => ({
            field: e.path[0],
            message: e.message
          }))
        })
      }

      const newMessage = await this.ContactModel.create({ input: result.data })
      return res.status(201).json({
        message: 'Tu mensaje ha sido enviado con éxito.',
        contact: newMessage
      })
    } catch (error) {
      console.error('❌ Error en ContactController.create:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  getAllAdmin = async (req, res) => {
    try {
      const { page = 1, limit = 10, search = '', status = '' } = req.query
      const filters = { search, status }

      const result = await this.ContactModel.getAll(filters, page, limit)
      return res.json(result)
    } catch (error) {
      console.error('❌ Error en ContactController.getAllAdmin:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  getById = async (req, res) => {
    try {
      const { id } = req.params
      const message = await this.ContactModel.getById({ id })

      if (!message) {
        return res.status(404).json({ error: 'Message not found' })
      }
      return res.json(message)
    } catch (error) {
      console.error('❌ Error en ContactController.getById:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  updateStatus = async (req, res) => {
    try {
      const { id } = req.params
      const result = validateUpdateContact(req.body)

      if (!result.success) {
        return res.status(400).json({
          error: result.error.issues.map(e => e.message).join(', ')
        })
      }

      const updated = await this.ContactModel.updateStatus({ id, input: result.data })
      if (!updated) {
        return res.status(404).json({ error: 'Message not found' })
      }

      return res.json({ 
        message: 'Buzón y respuesta actualizados con éxito.', 
        data: updated 
      })
    } catch (error) {
      console.error('❌ Error en ContactController.updateStatus:', error)
      return res.status(500).json({ error: error.message })
    }
  }

  toggleStatus = async (req, res) => {
    try {
      const { id } = req.params
      const updatedMessage = await this.ContactModel.toggleStatus(id)

      return res.status(200).json({
        message: `El estado del mensaje cambió con éxito a: ${updatedMessage.status}`,
        contact: updatedMessage
      })
    } catch (error) {
      console.error('❌ Error en ContactController.toggleStatus:', error)
      if (error.status === 404) {
        return res.status(404).json({ error: error.message })
      }
      return res.status(500).json({ error: 'Error interno del servidor.' })
    }
  }
}
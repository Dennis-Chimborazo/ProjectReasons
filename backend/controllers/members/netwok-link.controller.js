import { validateNetworkLink, validateUpdateNetworkLink } from '../../schemas/members/netwok-link/netwok-link.validate.js'

export class NetworkLinkController {
  constructor (NetworkLinkModel) {
    this.NetworkLinkModel = NetworkLinkModel
  }

  getAll = async (req, res) => {
    try {
      const links = await this.NetworkLinkModel.getAll()
      return res.json(links)
    } catch (error) {
      return res.status(500).json({ error: error.message })
    }
  }

  getByMember = async (req, res) => {
    try {
      const { memberId } = req.params
      const links = await this.NetworkLinkModel.getByMemberId({ memberId })
      return res.json(links)
    } catch (error) {
      return res.status(500).json({ error: error.message })
    }
  }

  update = async (req, res) => {
    try {
      const { id } = req.params
      const result = validateUpdateNetworkLink(req.body)

      if (!result.success) {
        return res.status(400).json({ error: result.error.issues.map(e => e.message).join(', ') })
      }

      const updated = await this.NetworkLinkModel.update({ id, input: result.data })
      if (!updated) return res.status(404).json({ error: 'Link not found' })

      return res.json({ message: 'Link updated successfully', data: updated })
    } catch (error) {
      return res.status(500).json({ error: error.message })
    }
  }

  delete = async (req, res) => {
    try {
      const { id } = req.params
      const success = await this.NetworkLinkModel.delete({ id })
      if (!success) return res.status(404).json({ error: 'Link not found' })

      return res.json({ message: 'Social network link permanently deleted' })
    } catch (error) {
      return res.status(500).json({ error: error.message })
    }
  }
}
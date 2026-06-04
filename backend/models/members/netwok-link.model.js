import { networkLinkSchema } from '../../schemas/../schemas/members/index.js'

export class NetworkLinkModel {

  static async getAll() {
    try {
      return await networkLinkSchema.findAll()
    } catch (error) {
      console.error('❌ Error en NetworkLinkModel.getAll:', error)
      throw error
    }
  }

  static async getByMemberId({ memberId }) {
    try {
      return await networkLinkSchema.findAll({ where: { memberId } })
    } catch (error) {
      console.error('❌ Error en NetworkLinkModel.getByMemberId:', error)
      throw error
    }
  }

  static async update({ id, input }) {
    try {
      const link = await networkLinkSchema.findByPk(id)
      if (!link) return null
      return await link.update(input)
    } catch (error) {
      console.error('❌ Error en NetworkLinkModel.update:', error)
      throw error
    }
  }

  static async delete({ id }) {
    try {
      const link = await networkLinkSchema.findByPk(id)
      if (!link) return null
      await link.destroy()
      return true
    } catch (error) {
      console.error('❌ Error en NetworkLinkModel.delete:', error)
      throw error
    }
  }
}
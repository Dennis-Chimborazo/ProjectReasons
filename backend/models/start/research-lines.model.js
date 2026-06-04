import { researchLinesSchema } from '../../schemas/start/index.js'
import { Op } from 'sequelize'

export class ResearchLineModel {

  static async getAll (filters = {}, page = 1, limit = 10) {
    try {
      const offset = (page - 1) * limit
      const whereConditions = {}

      if (filters.informationId) whereConditions.informationId = filters.informationId
      if (filters.is_active !== undefined && filters.is_active !== '') {
        whereConditions.is_active = filters.is_active === 'true' || filters.is_active === true
      }

      if (filters.search) {
        const query = `%${filters.search.trim()}%`
        whereConditions[Op.or] = [
          { title: { [Op.iLike]: query } },
          { description: { [Op.iLike]: query } }
        ]
      }

      const { count, rows } = await researchLinesSchema.findAndCountAll({
        where: whereConditions,
        limit: Number(limit),
        offset: Number(offset),
        order: [['createdAt', 'DESC']]
      })

      return {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: Number(page),
        researchLines: rows
      }
    } catch (error) {
      console.error('❌ Error en ResearchLineModel.getAll:', error)
      throw error
    }
  }

  static async getById ({ id }) {
    try {
      return await researchLinesSchema.findByPk(id)
    } catch (error) {
      console.error('❌ Error en ResearchLineModel.getById:', error)
      throw error
    }
  }

  static async create ({ input }) {
    try {
      return await researchLinesSchema.create(input)
    } catch (error) {
      console.error('❌ Error en ResearchLineModel.create:', error)
      throw error
    }
  }

  static async update ({ id, input }) {
    try {
      const record = await researchLinesSchema.findByPk(id)
      if (!record) return null
      await record.update(input)
      return record
    } catch (error) {
      console.error('❌ Error en ResearchLineModel.update:', error)
      throw error
    }
  }

  static async delete ({ id }) {
    try {
      const record = await researchLinesSchema.findByPk(id)
      if (!record) return null
      await record.update({ is_active: false })
      return true
    } catch (error) {
      console.error('❌ Error en ResearchLineModel.delete:', error)
      throw error
    }
  }

  static async toggleStatus (id) {
    try {
      const record = await researchLinesSchema.findByPk(id)
      if (!record) {
        const error = new Error('Línea de investigación no encontrada')
        error.status = 404
        throw error
      }
      record.is_active = !record.is_active
      await record.save()
      return record
    } catch (error) {
      console.error('❌ Error en ResearchLineModel.toggleStatus:', error)
      throw error
    }
  }
}
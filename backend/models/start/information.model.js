import {
  informationSchema,
  specificObjectiveSchema,
  researchLinesSchema
} from '../../schemas/start/index.js'

import { Op } from 'sequelize'
import { imagesService } from '../../services/images.service.js'
import { ImageFolder } from '../../enums/image-folder.enum.js'

export class InformationModel {

  static async getAll (filters = {}, page = 1, limit = 10) {
    try {
      const offset = (page - 1) * limit
      const whereConditions = {}

      if (filters.is_active !== undefined && filters.is_active !== '') {
        whereConditions.is_active =
          filters.is_active === 'true' || filters.is_active === true
      }

      if (filters.search) {
        const query = `%${filters.search.trim()}%`

        whereConditions[Op.or] = [
          { description: { [Op.iLike]: query } },
          { general_objective: { [Op.iLike]: query } },
          { domain: { [Op.iLike]: query } }
        ]
      }

      const childrenFilter =
        filters.is_active === 'true' || filters.is_active === true
          ? { is_active: true }
          : {}

      const { count, rows } = await informationSchema.findAndCountAll({
        where: whereConditions,
        limit: Number(limit),
        offset: Number(offset),
        distinct: true,
        include: [
          {
            model: specificObjectiveSchema,
            as: 'specificObjectives',
            where: childrenFilter,
            required: false
          },
          {
            model: researchLinesSchema,
            as: 'researchLines',
            where: childrenFilter,
            required: false
          }
        ],
        order: [['createdAt', 'DESC']]
      })

      return {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: Number(page),
        informations: rows
      }
    } catch (error) {
      console.error('❌ Error en InformationModel.getAll:', error)
      throw error
    }
  }

  static async getById ({ id }) {
    try {
      return await informationSchema.findByPk(id, {
        include: [
          {
            model: specificObjectiveSchema,
            as: 'specificObjectives'
          },
          {
            model: researchLinesSchema,
            as: 'researchLines'
          }
        ]
      })
    } catch (error) {
      console.error('❌ Error en InformationModel.getById:', error)
      throw error
    }
  }

  static async create ({ input, file }) {
    try {
      const defaultImage = await imagesService.ensureDefaultImage()

      const newInformation = await informationSchema.create({
        ...input,
        url_image: defaultImage
      })

      if (file) {
        const processedImage = await imagesService.saveImage(
          newInformation.id,
          file,
          ImageFolder.INFORMATION
        )

        await newInformation.update({
          url_image: processedImage.url
        })
      }

      return newInformation
    } catch (error) {
      console.error('❌ Error en InformationModel.create:', error)
      throw error
    }
  }

  static async update ({ id, input, file }) {
    try {
      const record = await informationSchema.findByPk(id)

      if (!record) return null

      if (file) {
        await imagesService.deleteImageByPath(record.url_image)

        const processedImage = await imagesService.saveImage(
          id,
          file,
          ImageFolder.INFORMATION
        )

        input.url_image = processedImage.url
      }

      await record.update(input)

      return record
    } catch (error) {
      console.error('❌ Error en InformationModel.update:', error)
      throw error
    }
  }

  static async delete ({ id }) {
    try {
      const record = await informationSchema.findByPk(id)

      if (!record) return null

      await record.update({
        is_active: false
      })

      return true
    } catch (error) {
      console.error('❌ Error en InformationModel.delete:', error)
      throw error
    }
  }

  static async toggleStatus (id) {
    try {
      const record = await informationSchema.findByPk(id)

      if (!record) {
        const error = new Error('Bloque de información no encontrado')
        error.status = 404
        throw error
      }

      record.is_active = !record.is_active

      await record.save()

      return record
    } catch (error) {
      console.error('❌ Error en InformationModel.toggleStatus:', error)
      throw error
    }
  }
}
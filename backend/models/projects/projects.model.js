import { ProjectSchema } from '../../schemas/projects/projects.schemas.js'
import { imagesService } from '../../services/images.service.js'
import { ImageFolder } from '../../enums/image-folder.enum.js'
import { Op } from 'sequelize';
export class ProjectModel {

  static async create({ input, file }) {
    try {
      const defaultImage = await imagesService.ensureDefaultImage()

      const newProject = await ProjectSchema.create({
        ...input,
        url_image: defaultImage
      })

      if (file) {
        const processedImage = await imagesService.saveImage(
          newProject.id,
          file,
          ImageFolder.PROJECT
        )

        await newProject.update({
          url_image: processedImage.url
        })
      }

      return newProject
    } catch (error) {
      console.error('❌ Error en ProjectModel.create:', error)
      throw error
    }
  }

  static async getAll(filters = {}, page = 1, limit = 10) {
    try {
      const offset = (page - 1) * limit;
      const whereConditions = {};

      // Filtro por Estado
      if (filters.is_active !== undefined && filters.is_active !== '') {
        whereConditions.is_active = filters.is_active === 'true' || filters.is_active === true;
      }

      // Filtro por Buscador Global
      if (filters.search) {
        const query = `%${filters.search.trim()}%`;
        
        // 🚀 CORREGIDO: Se usan corchetes [] para las propiedades dinámicas de objetos en JS
        whereConditions[Op.or] = [
          { title: { [Op.iLike]: query } },
          { description: { [Op.iLike]: query } },
          { members: { [Op.iLike]: query } },
          { objetives: { [Op.iLike]: query } },
          { results: { [Op.iLike]: query } }
        ];
      }

      const { count, rows } = await ProjectSchema.findAndCountAll({
        where: whereConditions,
        limit: Number(limit),
        offset: Number(offset),
        order: [['createdAt', 'DESC']]
      });

      return {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: Number(page),
        projects: rows
      };
    } catch (error) {
      console.error('❌ Error en ProjectModel.getAll:', error);
      throw error;
    }
  }

  static async getById({ id }) {
    try {
      return await ProjectSchema.findByPk(id)
    } catch (error) {
      console.error('❌ Error en ProjectModel.getById:', error)
      throw error
    }
  }

  static async update({ id, input, file }) {
    try {
      const foundProject = await ProjectSchema.findByPk(id)
      if (!foundProject) return null

      if (file) {
        await imagesService.deleteImageByPath(foundProject.url_image)

        const processedImage = await imagesService.saveImage(
          id,
          file,
          ImageFolder.PROJECT
        )

        input.url_image = processedImage.url
      }

      await foundProject.update(input)

      return foundProject
    } catch (error) {
      console.error('❌ Error en ProjectModel.update:', error)
      throw error
    }
  }

  static async deleteLogical({ id }) {
    try {
      const foundProject = await ProjectSchema.findByPk(id)
      if (!foundProject) return null

      await foundProject.update({ is_active: false })

      return true
    } catch (error) {
      console.error('❌ Error en ProjectModel.deleteLogical:', error)
      throw error
    }
  }

  static async toggleStatus(id) {
    try {
      // 1. Buscar el proyecto por su ID de manera explícita
      const project = await ProjectSchema.findByPk(id)
      
      if (!project) {
        const error = new Error('Proyecto no encontrado')
        error.status = 404
        throw error
      }

      // 2. Alternar dinámicamente el booleano al valor opuesto
      project.is_active = !project.is_active
      
      // 3. Guardar los cambios en la base de datos
      await project.save()

      return project
    } catch (error) {
      console.error(' Error en ProjectModel.toggleStatus:', error)
      throw error
    }
  }
}
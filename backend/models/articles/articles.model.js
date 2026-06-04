import { articleSchema } from '../../schemas/articles/articles.schemas.js'
import { imagesService } from '../../services/images.service.js'
import { ImageFolder } from '../../enums/image-folder.enum.js'
import { Op } from 'sequelize';

export class ArticleModel {

  static async create({ input, file }) {
    try {
      const defaultImage = await imagesService.ensureDefaultImage() // O tu imagen hardcodeada si no usas esta función aquí

      const newArticle = await articleSchema.create({
        ...input,
        url_image: defaultImage || '/uploads/default-article.webp'
      })

      if (file) {
        const processedImage = await imagesService.saveImage(
          newArticle.id,
          file,
          ImageFolder.ARTICLES
        )

        await newArticle.update({
          url_image: processedImage.url
        })
      }

      return newArticle
    } catch (error) {
      console.error('❌ Error en ArticleModel.create:', error)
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
        
        whereConditions[Op.or] = [
          { title: { [Op.iLike]: query } },
          { members: { [Op.iLike]: query } },
          { summary: { [Op.iLike]: query } },
          { appointment: { [Op.iLike]: query } }
        ];
      }

      const { count, rows } = await articleSchema.findAndCountAll({
        where: whereConditions,
        limit: Number(limit),
        offset: Number(offset),
        order: [['createdAt', 'DESC']]
      });

      return {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: Number(page),
        articles: rows
      };
    } catch (error) {
      console.error('❌ Error en ArticleModel.getAll:', error);
      throw error;
    }
  }

  static async getById({ id }) {
    try {
      return await articleSchema.findByPk(id)
    } catch (error) {
      console.error('❌ Error en ArticleModel.getById:', error)
      throw error
    }
  }

  static async update({ id, input, file }) {
    try {
      const foundArticle = await articleSchema.findByPk(id)
      if (!foundArticle) return null

      if (file) {
        // Evitamos borrar la imagen por defecto si existiera
        if (foundArticle.url_image && !foundArticle.url_image.includes('default-article.webp')) {
          await imagesService.deleteImageByPath(foundArticle.url_image)
        }

        const processedImage = await imagesService.saveImage(
          id,
          file,
          ImageFolder.ARTICLES
        )

        input.url_image = processedImage.url
      }

      await foundArticle.update(input)

      return foundArticle
    } catch (error) {
      console.error('❌ Error en ArticleModel.update:', error)
      throw error
    }
  }

  static async deleteLogical({ id }) {
    try {
      const foundArticle = await articleSchema.findByPk(id)
      if (!foundArticle) return null

      await foundArticle.update({ is_active: false })

      return true
    } catch (error) {
      console.error('❌ Error en ArticleModel.deleteLogical:', error)
      throw error
    }
  }

  static async toggleStatus(id) {
    try {
      const article = await articleSchema.findByPk(id)
      
      if (!article) {
        const error = new Error('Artículo no encontrado')
        error.status = 404
        throw error
      }

      article.is_active = !article.is_active
      await article.save()

      return article
    } catch (error) {
      console.error('❌ Error en ArticleModel.toggleStatus:', error)
      throw error
    }
  }
}
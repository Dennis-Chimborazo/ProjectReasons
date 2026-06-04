import { memberSchema, networkLinkSchema } from '../../schemas/members/index.js'
import { imagesService } from '../../services/images.service.js'
import { ImageFolder } from '../../enums/image-folder.enum.js'
import { sequelize } from '../../config/dbPostgres.js'
import { Op } from 'sequelize'

export class MemberModel {

  static async create({ input, file }) {
    const t = await sequelize.transaction(); // Transacción atómica garantizada
    try {
      const defaultImage = await imagesService.ensureDefaultImage();
      const { networkLinks, ...memberData } = input;

      // 1. Crear el miembro base
      const newMember = await memberSchema.create({
        ...memberData,
        url_image: defaultImage || '/uploads/default-member.webp'
      }, { transaction: t });

      // 2. Si vienen redes asociadas, inyectarles el memberId y crearlas en bloque
      if (networkLinks && networkLinks.length > 0) {
        const linksWithId = networkLinks.map(link => ({
          ...link,
          memberId: newMember.id
        }));
        await networkLinkSchema.bulkCreate(linksWithId, { transaction: t });
      }

      // 3. Procesamiento y guardado físico de la imagen
      if (file) {
        const processedImage = await imagesService.saveImage(
          newMember.id,
          file,
          ImageFolder.MEMBERS
        );
        await newMember.update({ url_image: processedImage.url }, { transaction: t });
      }

      await t.commit();

      // Devolver el registro completo incluyendo sus enlaces
      return await memberSchema.findByPk(newMember.id, {
        include: [{ model: networkLinkSchema, as: 'networkLinks' }]
      });

    } catch (error) {
      await t.rollback();
      console.error('❌ Error en MemberModel.create:', error);
      throw error;
    }
  }

  static async getAll(filters = {}, page = 1, limit = 10) {
    try {
      const offset = (page - 1) * limit;
      const whereConditions = {};

      if (filters.is_active !== undefined && filters.is_active !== '') {
        whereConditions.is_active = filters.is_active === 'true' || filters.is_active === true;
      }

      if (filters.search) {
        const query = `%${filters.search.trim()}%`;
        whereConditions[Op.or] = [
          { name: { [Op.iLike]: query } },
          { lastname: { [Op.iLike]: query } },
          { biography: { [Op.iLike]: query } },
          { position: { [Op.iLike]: query } }
        ];
      }

      const { count, rows } = await memberSchema.findAndCountAll({
        where: whereConditions,
        limit: Number(limit),
        offset: Number(offset),
        include: [{ model: networkLinkSchema, as: 'networkLinks' }],
        distinct: true, // Crucial al usar findAndCountAll con relaciones hasMany para evitar conteos inflados
        order: [['createdAt', 'DESC']]
      });

      return {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: Number(page),
        members: rows
      };
    } catch (error) {
      console.error('❌ Error en MemberModel.getAll:', error);
      throw error;
    }
  }

  static async getById({ id }) {
    try {
      return await memberSchema.findByPk(id, {
        include: [{ model: networkLinkSchema, as: 'networkLinks' }]
      });
    } catch (error) {
      console.error('❌ Error en MemberModel.getById:', error);
      throw error;
    }
  }

  static async update({ id, input, file }) {
    try {
      const foundMember = await memberSchema.findByPk(id);
      if (!foundMember) return null;

      if (file) {
        if (foundMember.url_image && !foundMember.url_image.includes('default-member.webp')) {
          await imagesService.deleteImageByPath(foundMember.url_image);
        }
        const processedImage = await imagesService.saveImage(id, file, ImageFolder.MEMBERS);
        input.url_image = processedImage.url;
      }

      await foundMember.update(input);
      return await this.getById({ id });
    } catch (error) {
      console.error('❌ Error en MemberModel.update:', error);
      throw error;
    }
  }

  static async deleteLogical({ id }) {
    try {
      const foundMember = await memberSchema.findByPk(id);
      if (!foundMember) return null;

      await foundMember.update({ is_active: false });
      return true;
    } catch (error) {
      console.error('❌ Error en MemberModel.deleteLogical:', error);
      throw error;
    }
  }

  static async toggleStatus(id) {
    try {
      const member = await memberSchema.findByPk(id);
      if (!member) {
        const error = new Error('Miembro no encontrado');
        error.status = 404;
        throw error;
      }

      member.is_active = !member.is_active;
      await member.save();
      return member;
    } catch (error) {
      console.error('❌ Error en MemberModel.toggleStatus:', error);
      throw error;
    }
  }
}
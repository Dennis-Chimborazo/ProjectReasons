import { contactSchema } from '../../schemas/contact/contact.schemas.js'
import { Op } from 'sequelize'

export class ContactModel {
  
  static async create ({ input }) {
    try {
      return await contactSchema.create(input)
    } catch (error) {
      console.error('❌ Error en ContactModel.create:', error)
      throw error
    }
  }

  static async getAll (filters = {}, page = 1, limit = 10) {
    try {
      const offset = (page - 1) * limit;
      const whereConditions = {};

      // Filtro exacto por Estado ('pendiente', 'leído', 'respondido')
      if (filters.status !== undefined && filters.status !== '') {
        whereConditions.status = filters.status;
      }

      // Buscador Global por texto
      if (filters.search) {
        const query = `%${filters.search.trim()}%`;
        
        whereConditions[Op.or] = [
          { name: { [Op.iLike]: query } },
          { email: { [Op.iLike]: query } },
          { messages: { [Op.iLike]: query } },
          { response: { [Op.iLike]: query } }
        ];
      }

      const { count, rows } = await contactSchema.findAndCountAll({
        where: whereConditions,
        limit: Number(limit),
        offset: Number(offset),
        order: [['createdAt', 'DESC']]
      });

      return {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: Number(page),
        messages: rows
      };
    } catch (error) {
      console.error('❌ Error en ContactModel.getAll:', error);
      throw error;
    }
  }

  static async getById ({ id }) {
    try {
      return await contactSchema.findByPk(id)
    } catch (error) {
      console.error('❌ Error en ContactModel.getById:', error)
      throw error
    }
  }

  static async updateStatus ({ id, input }) {
    try {
      const message = await contactSchema.findByPk(id)
      if (!message) return null

      // Si actualizan a 'respondido' e ingresan texto, Sequelize actualiza tanto el status como response
      await message.update(input)
      return message
    } catch (error) {
      console.error('❌ Error en ContactModel.updateStatus:', error)
      throw error
    }
  }

  // Permite alternar rápidamente el estado de revisión lógica si es necesario
  static async toggleStatus (id) {
    try {
      const message = await contactSchema.findByPk(id)
      if (!message) {
        const error = new Error('Mensaje de contacto no encontrado')
        error.status = 404
        throw error
      }

      // Flujo cíclico elemental o toggle directo: de pendiente a leído
      message.status = message.status === 'pendiente' ? 'leído' : 'pendiente';
      await message.save()

      return message
    } catch (error) {
      console.error('❌ Error en ContactModel.toggleStatus:', error)
      throw error
    }
  }
}
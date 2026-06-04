import bcrypt from 'bcryptjs'
import { userSchema } from '../../schemas/user/user.schema.js'

export class UserModel {
  static async create ({ input }) {
    try {
      const { user, pass } = input

      const salt = await bcrypt.genSalt(10)
      const hashedPassword = await bcrypt.hash(pass, salt)

      return await userSchema.create({
        user,
        pass: hashedPassword
      })
    } catch (error) {
      console.error('❌ Error en UserModel.create:', error)
      throw error
    }
  }

  static async verifyCredentials ({ user, pass }) {
    try {
      const foundUser = await userSchema.findOne({
        where: { user }
      })

      if (!foundUser) {
        const error = new Error('El usuario no está registrado')
        error.status = 404
        error.field = 'user'
        throw error
      }

      const isMatch = await bcrypt.compare(pass, foundUser.pass)

      if (!isMatch) {
        const error = new Error('La contraseña es incorrecta')
        error.status = 401
        error.field = 'pass'
        throw error
      }

      return foundUser
    } catch (error) {
      if (error.field) throw error

      console.error('❌ Error en UserModel.verifyCredentials:', error)

      const customError = new Error('Error al verificar las credenciales')
      customError.status = 500
      customError.field = 'server'
      throw customError
    }
  }

  static async updatePassword ({ id, pass }) {
    try {
      const foundUser = await userSchema.findByPk(id)

      if (!foundUser) return null

      const salt = await bcrypt.genSalt(10)
      const hashedPassword = await bcrypt.hash(pass, salt)

      await foundUser.update({
        pass: hashedPassword
      })

      return foundUser
    } catch (error) {
      console.error('❌ Error en UserModel.updatePassword:', error)
      throw error
    }
  }

  static async getAll () {
    return await userSchema.findAll({
      attributes: {
        exclude: ['pass']
      }
    })
  }

  static async getById ({ id }) {
    return await userSchema.findByPk(id, {
      attributes: {
        exclude: ['pass']
      }
    })
  }
}
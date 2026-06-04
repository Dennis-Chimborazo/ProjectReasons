import { validateUser, validateUpdatePassword } from '../../schemas/user/user.validate.js'
import jwt from 'jsonwebtoken'

const SECRET_JWT_KEY = process.env.SECRET_JWT_KEY ?? 'tu_clave_secreta_super_segura_123'

export class UserController {
  constructor (UserModel) {
    this.UserModel = UserModel
  }

  create = async (req, res) => {
    try {
      const result = validateUser(req.body)

      if (!result.success) {
        return res.status(400).json({
          field: 'form',
          error: result.error.issues.map(e => e.message).join(', ')
        })
      }

      const newUser = await this.UserModel.create({
        input: result.data
      })

      const userResponse = newUser.toJSON()
      delete userResponse.pass

      return res.status(201).json({
        message: 'Usuario creado correctamente',
        user: userResponse
      })
    } catch (error) {
      console.error('❌ Error en UserController.create:', error)

      return res.status(400).json({
        field: 'form',
        error: error.message
      })
    }
  }

  login = async (req, res) => {
    try {
      const result = validateUser(req.body)

      if (!result.success) {
        return res.status(400).json({
          field: 'form',
          error: result.error.issues.map(e => e.message).join(', ')
        })
      }

      const { user, pass } = result.data

      const validUser = await this.UserModel.verifyCredentials({
        user,
        pass
      })

      const token = jwt.sign(
        {
          id: validUser.id,
          user: validUser.user
        },
        SECRET_JWT_KEY,
        {
          expiresIn: '2h'
        }
      )

      const userResponse = validUser.toJSON()
      delete userResponse.pass

      return res
        .cookie('access_token', token, {
          httpOnly: true,
          secure: false,
          sameSite: 'lax',
          maxAge: 1000 * 60 * 60 * 2
        })
        .status(200)
        .json({
          message: 'Authentication successful',
          user: userResponse
        })
    } catch (error) {
      if (error.field) {
        return res.status(error.status ?? 400).json({
          field: error.field,
          error: error.message
        })
      }

      console.error('❌ Error en UserController.login:', error)

      return res.status(500).json({
        field: 'server',
        error: 'Internal server error'
      })
    }
  }

  updatePassword = async (req, res) => {
    try {
      const { id } = req.params
      const result = validateUpdatePassword(req.body)

      if (!result.success) {
        return res.status(400).json({
          field: 'pass',
          error: result.error.issues.map(e => e.message).join(', ')
        })
      }

      const updatedUser = await this.UserModel.updatePassword({
        id,
        pass: result.data.pass
      })

      if (!updatedUser) {
        return res.status(404).json({
          field: 'user',
          error: 'Usuario no encontrado'
        })
      }

      return res.json({
        message: 'Contraseña actualizada correctamente'
      })
    } catch (error) {
      console.error('❌ Error en UserController.updatePassword:', error)

      return res.status(400).json({
        field: 'form',
        error: error.message
      })
    }
  }

  getAll = async (req, res) => {
    try {
      const users = await this.UserModel.getAll()
      return res.json(users)
    } catch (error) {
      console.error('❌ Error en UserController.getAll:', error)

      return res.status(500).json({
        field: 'server',
        error: error.message
      })
    }
  }
}
import { promises as fs } from 'fs'
import path from 'path'
import sharp from 'sharp'
import { randomUUID } from 'crypto'

export class ImagesService {
  constructor() {
    this.uploadsRoot = path.join(process.cwd(), 'uploads')
  }

  async ensureUploadsRoot() {
    await fs.mkdir(this.uploadsRoot, { recursive: true })
  }

  async ensureDefaultImage() {
    await this.ensureUploadsRoot()

    const defaultPath = path.join(this.uploadsRoot, 'default-placeholder.webp')

    try {
      await fs.access(defaultPath)
    } catch {
      await sharp({
        create: {
          width: 800,
          height: 500,
          channels: 4,
          background: '#e5e7eb'
        }
      })
        .webp({ quality: 80 })
        .toFile(defaultPath)
    }

    return '/uploads/default-placeholder.webp'
  }

  validateImage(file) {
    const allowedMimeTypes = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/webp',
      'image/avif',
      'image/tiff',
      'image/gif'
    ]

    if (!file) {
      throw new Error('No se recibió ningún archivo')
    }

    if (!allowedMimeTypes.includes(file.mimetype)) {
      throw new Error(`Formato de imagen no permitido: ${file.mimetype}`)
    }
  }

  async saveImage(id, file, folder) {
    try {
      this.validateImage(file)

      await this.ensureUploadsRoot()

      const imageUUID = randomUUID()

      const targetDir = path.join(this.uploadsRoot, folder, id)
      await fs.mkdir(targetDir, { recursive: true })

      const fileName = `${imageUUID}.webp`
      const outputPath = path.join(targetDir, fileName)

      const input = file.path || file.buffer

      if (!input) {
        throw new Error('No se recibió un archivo válido')
      }

      await sharp(input, { animated: false })
        .rotate()
        .resize(1200, 1200, {
          fit: 'inside',
          withoutEnlargement: true
        })
        .webp({ quality: 80 })
        .toFile(outputPath)

      if (file.path) {
        try {
          await fs.unlink(file.path)
        } catch {
          console.warn(`No se pudo eliminar el temporal: ${file.path}`)
        }
      }

      const relativePath = path
        .join('uploads', folder, id, fileName)
        .replace(/\\/g, '/')

      return {
        fileName,
        relativePath,
        url: `/${relativePath}`
      }
    } catch (error) {
      console.error(`❌ Error en ImagesService al guardar en ${folder}:`, error)
      throw new Error(`No se pudo procesar la imagen para ${folder}`)
    }
  }

  async deleteImageByPath(relativePath) {
    if (!relativePath) return

    if (relativePath === '/uploads/default-placeholder.webp') return

    const cleanPath = relativePath.startsWith('/')
      ? relativePath.substring(1)
      : relativePath

    const absolutePath = path.join(process.cwd(), cleanPath)

    try {
      await fs.unlink(absolutePath)
    } catch {
      console.warn(`Archivo no encontrado para eliminar: ${absolutePath}`)
    }
  }
}

export const imagesService = new ImagesService()
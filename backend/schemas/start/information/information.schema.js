import { DataTypes } from 'sequelize'
import { sequelize } from '../../../config/dbPostgres.js'

export const informationSchema = sequelize.define('Information', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  description: {
    type: DataTypes.TEXT, // Cambiado a TEXT para soportar descripciones largas
    allowNull: false
  },
  general_objective: {
    type: DataTypes.TEXT, // Cambiado a TEXT por la extensión típica de objetivos
    allowNull: false
  },
  domain: {
    type: DataTypes.STRING,
    allowNull: false
  },
  url_image: {
    type: DataTypes.STRING,
    allowNull: false
  },
  is_active: { // 🚀 NUEVO
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
}, {
  tableName: 'informations',
  timestamps: true
})
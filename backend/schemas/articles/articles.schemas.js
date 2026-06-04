import { DataTypes } from 'sequelize';
import { sequelize } from '../../config/dbPostgres.js';

export const articleSchema = sequelize.define('Article', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  title: { // 🚀 Corregido de 'tittle' a 'title' para normalizar el estándar
    type: DataTypes.STRING,
    allowNull: false
  },
  members: {
    type: DataTypes.TEXT, // Cambiado a TEXT por si la lista de miembros es larga
    allowNull: false
  },
  summary: {
    type: DataTypes.TEXT, // Cambiado a TEXT para soportar resúmenes extensos
    allowNull: false
  },
  appointment: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  },
  url_image: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'articles',
  timestamps: true // Crea automáticamente createdAt y updatedAt
});
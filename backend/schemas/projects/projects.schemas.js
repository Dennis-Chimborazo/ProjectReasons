import { DataTypes } from 'sequelize';
import { sequelize } from '../../config/dbPostgres.js';

export const ProjectSchema = sequelize.define('Project', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  title: { // 🚀 Corregido 'tittle' a 'title'
    type: DataTypes.STRING,
    allowNull: false
  },
  members: {
    type: DataTypes.TEXT, 
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  objetives: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  results: {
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
  tableName: 'projects',
  timestamps: true // Esto crea automáticamente createdAt y updatedAt
});
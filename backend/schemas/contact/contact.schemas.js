import { DataTypes } from 'sequelize';
import { sequelize } from '../../config/dbPostgres.js';

export const contactSchema = sequelize.define('Contact', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false
  },
  messages: { 
    type: DataTypes.TEXT,
    allowNull: false
  },
  status: { 
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'pendiente'
  },
  response: { 
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'contacts',
  timestamps: true
});
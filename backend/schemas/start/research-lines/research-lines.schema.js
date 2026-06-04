import { DataTypes } from 'sequelize'
import { sequelize } from '../../../config/dbPostgres.js'

export const researchLinesSchema = sequelize.define('ResearchLine', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  is_active: { 
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
}, {
  tableName: 'research-lines',
  timestamps: true
})
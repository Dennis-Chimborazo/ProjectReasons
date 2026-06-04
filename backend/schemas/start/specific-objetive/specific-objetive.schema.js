import { DataTypes } from 'sequelize'
import { sequelize } from '../../../config/dbPostgres.js'

export const specificObjectiveSchema = sequelize.define('SpecificObjective', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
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
  tableName: 'specific-objectives',
  timestamps: true
})
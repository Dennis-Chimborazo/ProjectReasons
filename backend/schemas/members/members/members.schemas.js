import { DataTypes } from 'sequelize'
import { sequelize } from '../../../config/dbPostgres.js'
import { is } from 'zod/locales'
import { email } from 'zod'

export const memberSchema = sequelize.define('Member', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
   lastname: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false
  },
   orcid_link: {
    type: DataTypes.STRING,
    allowNull: false
  },
  biography: {
    type: DataTypes.STRING,
    allowNull: false
  },
  position: {
    type: DataTypes.STRING,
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
  tableName: 'members',
    timestamps: true

})
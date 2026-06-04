import { DataTypes } from 'sequelize'
import { sequelize } from '../../../config/dbPostgres.js'

export const networkLinkSchema = sequelize.define('NetworkLink', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name_network: {
    type: DataTypes.STRING,
    allowNull: false
  },
   url_link: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, 

{
  tableName: 'network-links',
    timestamps: true

})
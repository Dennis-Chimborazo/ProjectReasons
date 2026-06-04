import { DataTypes } from 'sequelize'
import { sequelize } from '../../config/dbPostgres.js'

export const userSchema = sequelize.define('User', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    user: {
        type: DataTypes.STRING,
        allowNull: false
    },
    pass: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
tableName: 'users',
timestamps: true
})  
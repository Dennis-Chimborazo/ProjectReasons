import { memberSchema } from './members/members.schemas.js'
import { networkLinkSchema } from './netwok-link/netwok-link.schemas.js'

memberSchema.hasMany(networkLinkSchema, {
  foreignKey: {
    name: 'memberId',
    allowNull: false 
  },
  as: 'networkLinks', // Alias para los métodos de consulta (Ej: include: 'networkLinks')
  onDelete: 'CASCADE', // Si eliminas al miembro, se borran automáticamente todas sus redes
  onUpdate: 'CASCADE'
})

networkLinkSchema.belongsTo(memberSchema, {
  foreignKey: {
    name: 'memberId',
    allowNull: false
  },
  as: 'member'
})

export {
  memberSchema,
  networkLinkSchema
}
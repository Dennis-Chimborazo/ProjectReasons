import { informationSchema } from './information/information.schema.js'
import { specificObjectiveSchema } from './specific-objetive/specific-objetive.schema.js'
import { researchLinesSchema } from './research-lines/research-lines.schema.js'

// ====== RELACIÓN 1:N -> Información y Objetivos Específicos ======
informationSchema.hasMany(specificObjectiveSchema, {
  foreignKey: {
    name: 'informationId',
    allowNull: false
  },
  as: 'specificObjectives', // Alias para las consultas
  onDelete: 'CASCADE',      // Si se borra la info general, se borran sus objetivos específicos
  onUpdate: 'CASCADE'
})

specificObjectiveSchema.belongsTo(informationSchema, {
  foreignKey: {
    name: 'informationId',
    allowNull: false
  },
  as: 'information'
})


// ====== RELACIÓN 1:N -> Información y Líneas de Investigación ======
informationSchema.hasMany(researchLinesSchema, {
  foreignKey: {
    name: 'informationId',
    allowNull: false
  },
  as: 'researchLines',      // Alias para las consultas
  onDelete: 'CASCADE',      // Si se borra la info general, se borran sus líneas de investigación
  onUpdate: 'CASCADE'
})

researchLinesSchema.belongsTo(informationSchema, {
  foreignKey: {
    name: 'informationId',
    allowNull: false
  },
  as: 'information'
})

// Exportamos todos los modelos relacionados
export {
  informationSchema,
  specificObjectiveSchema,
  researchLinesSchema
}
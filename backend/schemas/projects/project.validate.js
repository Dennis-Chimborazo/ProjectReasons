import z from 'zod'

const projectValidationSchema = z.object({
  title: z.string({
    invalid_type_error: 'El título debe ser una cadena de texto.',
    required_error: 'El título es obligatorio.'
  }).min(3, 'El título debe tener al menos 3 caracteres.'),
  
  members: z.string({
    invalid_type_error: 'El campo de miembros debe ser una cadena de texto.',
    required_error: 'El campo de miembros es obligatorio.'
  }).min(5, 'La definición de miembros debe tener al menos 5 caracteres.'),

  description: z.string({
    invalid_type_error: 'La descripción debe ser una cadena de texto.',
    required_error: 'La descripción es obligatoria.'
  }).min(10, 'La descripción debe tener al menos 10 caracteres.'),

  objetives: z.string({
    invalid_type_error: 'Los objetivos deben ser una cadena de texto.',
    required_error: 'Los objetivos son obligatorios.'
  }),

  results: z.string({
    invalid_type_error: 'Los resultados deben ser una cadena de texto.',
    required_error: 'Los resultados son obligatorios.'
  }),

  is_active: z.boolean().optional().default(true),
})

// Validación parcial para actualizaciones
const updateProjectSchema = projectValidationSchema.partial()

export function validateProject (input) {
  return projectValidationSchema.safeParse(input)
}

export function validateUpdateProject (input) {
  return updateProjectSchema.safeParse(input)
}
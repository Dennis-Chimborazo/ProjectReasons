import z from 'zod'

const articleValidationSchema = z.object({
  title: z.string({
    invalid_type_error: 'El título debe ser una cadena de texto.',
    required_error: 'El título es obligatorio.'
  }).min(3, 'El título debe tener al menos 3 caracteres.'),
  
  members: z.string({
    invalid_type_error: 'El campo de miembros debe ser una cadena de texto.',
    required_error: 'El campo de miembros es obligatorio.'
  }).min(5, 'La definición de miembros debe tener al menos 5 caracteres.'),

  summary: z.string({
    invalid_type_error: 'El resumen debe ser una cadena de texto.',
    required_error: 'El resumen es obligatorio.'
  }).min(10, 'El resumen debe tener al menos 10 caracteres.'),

  appointment: z.string({
    invalid_type_error: 'La cita/nombramiento debe ser una cadena de texto.',
    required_error: 'La cita/nombramiento es obligatoria.'
  }),

  is_active: z.boolean().optional().default(true),
})

// Validación parcial para actualizaciones (PATCH)
const updateArticleSchema = articleValidationSchema.partial()

export function validateArticle (input) {
  return articleValidationSchema.safeParse(input)
}

export function validateUpdateArticle (input) {
  return updateArticleSchema.safeParse(input)
}
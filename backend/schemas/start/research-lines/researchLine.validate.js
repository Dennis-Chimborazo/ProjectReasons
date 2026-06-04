import z from 'zod'

const researchLineValidationSchema = z.object({
  title: z.string({
    required_error: 'El título es obligatorio.'
  }).min(3, 'El título debe tener al menos 3 caracteres.'),
  
  description: z.string({
    required_error: 'La descripción es obligatoria.'
  }).min(5, 'La descripción debe tener al menos 5 caracteres.'),
  
  informationId: z.string({
    required_error: 'El informationId es obligatorio.'
  }).uuid('Formato de informationId inválido.'),
  
  is_active: z.boolean().optional().default(true)
})

export function validateResearchLine (input) {
  return researchLineValidationSchema.safeParse(input)
}

export function validatePartialResearchLine (input) {
  return researchLineValidationSchema.partial().safeParse(input)
}
import z from 'zod'

const informationValidationSchema = z.object({
  description: z.string({
    required_error: 'La descripción es obligatoria.'
  }).min(10, 'La descripción debe tener al menos 10 caracteres.'),
  
  general_objective: z.string({
    required_error: 'El objetivo general es obligatorio.'
  }).min(10, 'El objetivo general debe tener al menos 10 caracteres.'),
  
  domain: z.string({
    required_error: 'El dominio es obligatorio.'
  }),
  is_active: z.boolean().optional().default(true)
})

export function validateInformation (input) {
  return informationValidationSchema.safeParse(input)
}

export function validatePartialInformation (input) {
  return informationValidationSchema.partial().safeParse(input)
}
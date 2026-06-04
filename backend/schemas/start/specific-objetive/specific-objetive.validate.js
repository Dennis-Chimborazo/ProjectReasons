import z from 'zod'

const specificObjectiveValidationSchema = z.object({
  description: z.string({
    required_error: 'La descripción del objetivo es obligatoria.'
  }).min(5, 'El objetivo debe tener al menos 5 caracteres.'),
  
  informationId: z.string({
    required_error: 'El informationId es obligatorio.'
  }).uuid('Formato de informationId inválido.'),
  
  is_active: z.boolean().optional().default(true)
})

export function validateObjective (input) {
  return specificObjectiveValidationSchema.safeParse(input)
}

export function validatePartialObjective (input) {
  return specificObjectiveValidationSchema.partial().safeParse(input)
}
import z from 'zod'

const contactValidationSchema = z.object({
  name: z.string({
    invalid_type_error: 'El nombre debe ser una cadena de texto.',
    required_error: 'El nombre es obligatorio.'
  }).min(2, 'El nombre debe tener al menos 2 caracteres.'),
  
  email: z.string({
    required_error: 'El correo electrónico es obligatorio.'
  }).email('El formato del correo electrónico es inválido.'),

  messages: z.string({
    invalid_type_error: 'El mensaje debe ser una cadena de texto.',
    required_error: 'El cuerpo del mensaje es obligatorio.'
  }).min(5, 'El mensaje debe tener al menos 5 caracteres.'),

  status: z.enum(['pendiente', 'leído', 'respondido']).optional().default('pendiente'),
  
  response: z.string().optional().nullable()
})

const updateContactSchema = contactValidationSchema.partial().refine(data => {
  if (data.status === 'respondido' && (!data.response || data.response.trim() === '')) {
    return false;
  }
  return true;
}, {
  message: "La respuesta es obligatoria cuando se marca el mensaje como 'respondido'.",
  path: ['response']
})

export function validateContact (input) {
  return contactValidationSchema.safeParse(input)
}

export function validateUpdateContact (input) {
  return updateContactSchema.safeParse(input)
}
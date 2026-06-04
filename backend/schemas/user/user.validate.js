import z from 'zod'

const userValidationSchema = z.object({
  user: z.string({
    invalid_type_error: 'Username must be a string.',
    required_error: 'Username is required.'
  }).min(3, 'Username must be at least 3 characters long.'),
  
  pass: z.string({
    invalid_type_error: 'Password must be a string.',
    required_error: 'Password is required.'
  }).min(6, 'Password must be at least 6 characters long.')
})

// Validación para cambiar la contraseña (solo requiere el campo pass)
const updatePasswordSchema = z.object({
  pass: userValidationSchema.shape.pass
})

export function validateUser (input) {
  return userValidationSchema.safeParse(input)
}

export function validateUpdatePassword (input) {
  return updatePasswordSchema.safeParse(input)
}
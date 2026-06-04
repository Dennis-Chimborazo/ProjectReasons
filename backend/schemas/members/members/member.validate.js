import z, { email } from 'zod'

const networkLinkValidationSchema = z.object({
  name_network: z.string({
    required_error: 'El nombre de la red social es obligatorio.'
  }).min(2, 'El nombre de la red debe tener al menos 2 caracteres.'),
  
  url_link: z.string({
    required_error: 'La URL es obligatoria.'
  }).url('El formato de la URL de la red social es inválido.')
})

const memberValidationSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres.'),
  lastname: z.string().min(2, 'El apellido debe tener al menos 2 caracteres.'),
  orcid_link: z.string().url('El formato de la URL de ORCID es inválido.'),
  biography: z.string().min(10, 'La biografía debe tener al menos 10 caracteres.'),
  position: z.string().min(3, 'El cargo debe tener al menos 3 caracteres.'),
  email: email({
    invalid_type_error: 'El correo electrónico debe ser una cadena de texto.',
    required_error: 'El correo electrónico es obligatorio.'
  }),
  is_active: z.boolean().optional().default(true),
  
  // Soporta la recepción opcional del listado de redes mapeadas desde el front
  networkLinks: z.preprocess((val) => {
    if (typeof val === 'string') {
      try { return JSON.parse(val); } catch { return []; }
    }
    return val;
  }, z.array(networkLinkValidationSchema).optional().default([]))
})

const updateMemberSchema = memberValidationSchema.partial()

export function validateMember (input) {
  return memberValidationSchema.safeParse(input)
}

export function validateUpdateMember (input) {
  return updateMemberSchema.safeParse(input)
}
import z from 'zod'

const singleNetworkLinkValidationSchema = z.object({
  name_network: z.string({
    required_error: 'El nombre de la red social es obligatorio.'
  }).min(2, 'El nombre debe tener al menos 2 caracteres.'),
  
  url_link: z.string({
    required_error: 'La URL es obligatoria.'
  }).url('El formato de la URL es inválido.'),

  memberId: z.string({
    required_error: 'El memberId es obligatorio para asociar esta red.'
  }).uuid('Formato de memberId inválido.')
})

const updateNetworkLinkSchema = singleNetworkLinkValidationSchema.partial()

export function validateNetworkLink (input) {
  return singleNetworkLinkValidationSchema.safeParse(input)
}

export function validateUpdateNetworkLink (input) {
  return updateNetworkLinkSchema.safeParse(input)
}
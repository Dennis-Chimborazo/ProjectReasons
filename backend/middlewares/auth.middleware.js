// backend/middlewares/auth.middleware.js
import jwt from 'jsonwebtoken'

const SECRET_JWT_KEY = process.env.SECRET_JWT_KEY ?? 'tu_clave_secreta_super_segura_123'

export const verifyAuthToken = (req, res, next) => {
  // Capturamos la cookie gracias a cookie-parser
  const token = req.cookies.access_token

  if (!token) {
    return res.status(401).json({ error: 'Acceso denegado. Token no proporcionado.' })
  }

  try {
    // Verificamos si matemáticamente el token fue firmado por nuestro servidor y no ha expirado
    const data = jwt.verify(token, SECRET_JWT_KEY)
    req.user = data // Inyectamos los datos del usuario en la petición para los controladores
    next() // Continuar al controlador de forma segura
  } catch (error) {
    return res.status(403).json({ error: 'Token inválido o expirado.' })
  }
}
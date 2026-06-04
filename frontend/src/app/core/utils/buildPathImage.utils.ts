import { environment } from '../../../environments/environment'; // Ajusta la ruta relativa a tu archivo de environments

/**
 * Toma una ruta relativa de imagen y la concatena con la URL base del entorno.
 * Maneja automáticamente las barras diagonales extras para evitar URLs mal formadas.
 * * @param relativePath Ejemplo: '/uploads/projects/.../imagen.webp' o 'uploads/projects/...'
 * @returns La URL absoluta completa de la imagen.
 */
export const buildImagePath = (relativePath: string | null | undefined): string => {
  if (!relativePath) {
    return ''; // O puedes retornar una imagen por defecto: '/assets/images/placeholder.webp'
  }

  const baseUrl = environment.URL_BASE_IMAGE;

  // Limpiamos si la baseUrl termina en /
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  
  // Limpiamos si la ruta relativa empieza con /
  const cleanRelativePath = relativePath.startsWith('/') ? relativePath : `/${relativePath}`;

  return `${cleanBaseUrl}${cleanRelativePath}`;
};
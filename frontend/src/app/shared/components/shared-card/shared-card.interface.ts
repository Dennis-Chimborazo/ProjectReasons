export interface ISharedCardData {
  id: string;
  title: string;
  image: string;
  subtitle?: string; // Para mostrar los miembros o autores
  description?: string; // Para el resumen o descripción del proyecto
  date?: string | Date;
}
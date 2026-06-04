export type MenuItem = {
  label: string;
  route: string;
};

// 📌 Prefijos de rutas base idénticos a tu archivo app.routes.ts
const URL_BASE_ADMIN = '/admin-panel';
const URL_BASE_PUBLIC = '/reasons';

// 🌍 Menú Público: Apunta a las rutas reales del MainLayout
export const MENU_ITEMS: MenuItem[] = [
  { label: 'Inicio', route: `${URL_BASE_PUBLIC}/home-page` },         
  { label: 'Artículos', route: `${URL_BASE_PUBLIC}/articles` },       
  { label: 'Investigaciones', route: `${URL_BASE_PUBLIC}/projects` }, 
  { label: 'Nosotros', route: `${URL_BASE_PUBLIC}/member` },         
  { label: 'Contacto', route: `${URL_BASE_PUBLIC}/contact` },         
];

// 🔐 Menú Administrativo: Soluciona la navegación usando la ruta absoluta completa hacia los hijos
export const MENU_ITEMS_ADMIN: MenuItem[] = [
  { label: 'Inicio', route: `${URL_BASE_ADMIN}/home-page` },       
  { label: 'Investigaciones', route: `${URL_BASE_ADMIN}/projects` }, 
  { label: 'Nosotros', route: `${URL_BASE_ADMIN}/member` },         
  { label: 'Contacto', route: `${URL_BASE_ADMIN}/contact` },        
  { label: 'Cerrar sesión', route: 'logout' }, 
];
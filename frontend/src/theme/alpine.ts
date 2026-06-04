import Alpine from 'alpinejs';

export function initAlpine() {
  (window as any).Alpine = Alpine;
  Alpine.start();
}
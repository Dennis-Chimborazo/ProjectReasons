export const MainLayoutClasses = {
  layout: `
    flex
    min-h-screen
    flex-col
    bg-[var(--color-background)]
    text-[var(--color-text-primary)]
  `,

  body: `
    flex-1
    w-full
  `,

  // OPTIMIZADO: Incrementamos a pt-28 (112px) de base para dar un margen de seguridad extra.
  // Cambiamos 'py-6' a 'pb-6' para que el padding inferior de la página no afecte a la cabecera superior.
  bodyContainer: `
    mx-auto
    w-full
    max-w-7xl
    pt-10
    pb-6
    px-4
    sm:px-6
    lg:px-8
    transition-all
    duration-300
  `
} as const;
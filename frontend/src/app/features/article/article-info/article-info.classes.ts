export const ArticleInfoClasses = {
  container: `
    w-full
    min-h-screen
    bg-[var(--color-background)]
    text-[var(--color-text-primary)]
    pb-20
  `,

  // SOLUCIÓN DEFINITIVA: Incrementamos pt-6 a pt-28 para empujar toda la vista por debajo del Navbar fijo
  topBar: `
    max-w-4xl
    mx-auto
    px-4
    sm:px-6
    pt-28
    pb-2
  `,

  btnBack: `
    inline-flex
    items-center
    gap-2
    text-sm
    font-bold
    text-[var(--color-text-secondary)]
    hover:text-[var(--color-primary)]
    transition-colors
    duration-200
    cursor-pointer
  `,

  // Envoltura central del artículo científico
  contentWrapper: `
    max-w-4xl
    mx-auto
    px-4
    sm:px-6
    flex
    flex-col
    gap-8
  `,

  headerBlock: `
    space-y-4
  `,

  title: `
    text-2xl
    sm:text-4xl
    font-black
    tracking-tight
    text-[var(--color-primary)]
    leading-tight
  `,

  metaGrid: `
    grid
    grid-cols-1
    sm:grid-cols-2
    gap-4
    py-4
    border-y
    border-[var(--color-border)]
  `,

  metaBox: `
    flex
    flex-col
    gap-1
  `,

  metaLabel: `
    text-[11px]
    font-bold
    tracking-widest
    text-[var(--color-text-muted)]
    uppercase
  `,

  metaValue: `
    text-xs
    sm:text-sm
    font-semibold
    text-[var(--color-text-primary)]
    whitespace-pre-line
    leading-relaxed
  `,

  // Imagen destacada del paper científico
  imageWrapper: `
    w-full
    h-[250px]
    sm:h-[400px]
    rounded-2xl
    overflow-hidden
    bg-neutral-950
    border
    border-[var(--color-border)]
    shadow-sm
  `,

  image: `
    w-full
    h-full
    object-cover
  `,

  // Secciones de Lectura
  bodySection: `
    space-y-3
  `,

  sectionHeading: `
    text-lg
    sm:text-xl
    font-extrabold
    tracking-tight
    text-[var(--color-primary)]
    flex
    items-center
    gap-2
  `,

  headingIndicator: `
    w-1
    h-5
    rounded-full
    bg-[var(--color-secondary)]
  `,

  bodyText: `
    text-sm
    sm:text-base
    text-[var(--color-text-secondary)]
    leading-relaxed
    text-justify
  `,

  // Bloque destacado para la Cita Bibliográfica (Estilo Corporativo Universitario)
  appointmentBox: `
    bg-[var(--color-surface)]
    border-l-4
    border-[var(--color-secondary)]
    p-5
    rounded-r-xl
    shadow-sm
  `,

  appointmentText: `
    text-xs
    sm:text-sm
    font-medium
    font-mono
    text-[var(--color-text-secondary)]
    leading-relaxed
  `,

  loadingContainer: `
    w-full
    h-[60vh]
    flex
    items-center
    justify-center
  `,

  loadingText: `
    text-sm
    font-bold
    text-[var(--color-primary)]
    animate-pulse
  `
} as const;
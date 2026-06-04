export const SharedCardClasses = {
  // Contenedor principal adaptable según el tamaño de pantalla
  card: `
    group
    relative
    w-full
    flex
    flex-col
    sm:flex-row
    lg:flex-col
    bg-[var(--color-surface)]
    border
    border-[var(--color-border)]
    rounded-2xl
    overflow-hidden
    shadow-sm
    hover:shadow-md
    hover:border-[var(--color-border-focus)]
    transition-all
    duration-300
  `,

  // Envoltura de la imagen responsiva
  imageWrapper: `
    relative
    w-full
    h-36
    sm:w-40
    sm:h-auto
    lg:w-full
    lg:h-48
    shrink-0
    overflow-hidden
    bg-neutral-900
  `,

  image: `
    w-full
    h-full
    object-cover
    transition-transform
    duration-500
    group-hover:scale-105
  `,

  // Contenedor de los textos y metadatos
  content: `
    p-4
    sm:p-5
    flex
    flex-col
    flex-1
    justify-between
    gap-3
    min-w-0
  `,

  // Encabezados y títulos
  textGroup: `
    space-y-1.5
    min-w-0
  `,

  title: `
    text-base
    sm:text-lg
    font-bold
    tracking-tight
    text-[var(--color-text-primary)]
    line-clamp-2
    group-hover:text-[var(--color-primary)]
    transition-colors
    duration-200
  `,

  subtitle: `
    text-xs
    font-medium
    text-[var(--color-secondary)]
    truncate
  `,

  // Cuerpo de texto descriptivo
  description: `
    text-xs
    sm:text-sm
    text-[var(--color-text-secondary)]
    line-clamp-2
    sm:line-clamp-3
    leading-relaxed
  `,

  // Pie de la tarjeta para fechas o badges
  footer: `
    pt-2
    border-t
    border-[var(--color-border)]/60
    flex
    items-center
    justify-between
  `,

  dateText: `
    text-[10px]
    sm:text-xs
    font-semibold
    tracking-wider
    text-[var(--color-text-secondary)]/80
    uppercase
  `,

  actionLink: `
    text-xs
    font-bold
    text-[var(--color-primary)]
    flex
    items-center
    gap-1
    group-hover:translate-x-0.5
    transition-transform
    duration-200
  `
} as const;
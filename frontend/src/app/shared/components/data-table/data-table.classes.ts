export const DataTableClasses = {
  // Contenedor con scroll horizontal automático en móviles
  tableWrapper: `
    w-full
    overflow-x-auto
    rounded-xl
    border
    border-[var(--color-border)]
    bg-[var(--color-surface)]
    shadow-sm
  `,
  table: `
    w-full
    min-w-[600px] /* Asegura que en móviles mantenga una estructura legible al scrollear */
    text-left
    border-collapse
  `,
  thead: `
    bg-[var(--color-background-muted)]
    border-b
    border-[var(--color-border)]
  `,
  th: `
    px-6
    py-4
    text-xs
    font-semibold
    uppercase
    tracking-wider
    text-[var(--color-text-muted)]
  `,
  tbody: `
    divide-y
    divide-[var(--color-border)]
  `,
  tr: `
    hover:bg-[var(--color-background-hover)]
    transition-colors
    duration-150
  `,
  td: `
    px-6
    py-4
    text-sm
    text-[var(--color-text-primary)]
    align-middle
  `,
  // Estilos de la Paginación
  paginationWrapper: `
    flex
    flex-col
    sm:flex-row
    items-center
    justify-between
    gap-4
    mt-4
    px-4
    py-3
  `,
  paginationInfo: `
    text-sm
    text-[var(--color-text-muted)]
  `,
  paginationNav: `
    inline-flex
    -space-x-px
    rounded-md
    shadow-sm
  `,
  pageButton: `
    relative
    inline-flex
    items-center
    px-4
    py-2
    text-sm
    font-medium
    border
    border-[var(--color-border)]
    bg-[var(--color-surface)]
    hover:bg-[var(--color-background-hover)]
    disabled:opacity-50
    disabled:cursor-not-allowed
    transition-colors
    first:rounded-l-md
    last:rounded-r-md
  `,
  activePage: `
    z-10
    bg-[var(--color-primary-light)]
    border-[var(--color-primary)]
    text-[var(--color-primary)]
  `
} as const;
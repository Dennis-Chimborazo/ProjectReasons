export const SelectClasses = {
  container: `
    flex
    flex-col
    gap-1.5
    w-full
  `,
  label: `
    text-sm
    font-medium
    text-[var(--color-text-primary)]
  `,
  wrapper: `
    relative
    w-full
  `,
  select: `
    w-full
    appearance-none
    rounded-lg
    border
    border-[var(--color-border)]
    bg-[var(--color-surface)]
    px-3
    py-2.5
    pr-10
    text-sm
    text-[var(--color-text-primary)]
    outline-none
    cursor-pointer
    transition-all
    duration-200
    focus:border-[var(--color-primary)]
    focus:ring-1
    focus:ring-[var(--color-primary)]
    disabled:opacity-50
    disabled:cursor-not-allowed
  `,
  // Icono de la flecha hacia abajo personalizado
  arrowIcon: `
    pointer-events-none
    absolute
    inset-y-0
    right-0
    flex
    items-center
    px-3
    text-[var(--color-text-muted)]
  `
} as const;
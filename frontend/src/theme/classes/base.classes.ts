export const BaseClasses = {
  page: `
    min-h-screen
    bg-[var(--color-background)]
    text-[var(--color-text-primary)]
  `,

  pageSoft: `
    min-h-screen
    bg-[var(--color-surface)]
    text-[var(--color-text-primary)]
  `,

  container: `
    mx-auto
    w-full
    max-w-7xl
    px-4
    sm:px-6
    lg:px-8
  `
} as const;
export const AuthLayoutClasses = {
  layout: `
    min-h-screen
    w-full
    bg-gradient-to-br
    from-[var(--gradient-start)]
    to-[var(--gradient-end)]
    text-[var(--color-text-primary)]
  `,

  container: `
    flex
    min-h-screen
    w-full
    items-center
    justify-center
    px-4
    py-6
    sm:px-6
    lg:px-8
  `
} as const;
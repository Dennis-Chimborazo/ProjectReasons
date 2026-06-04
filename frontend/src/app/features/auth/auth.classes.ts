export const AuthClasses = {
  page: `
    min-h-[calc(100vh-96px)]
    w-full
    bg-gradient-to-br
    from-[var(--gradient-start)]
    to-[var(--gradient-end)]
    px-4
    py-10
    flex
    items-center
    justify-center
  `,

  card: `
    w-full
    max-w-md
    rounded-3xl
    border
    border-[var(--color-border)]
    bg-white
    p-8
    shadow-xl
  `,

  logoBox: `
    mb-6
    flex
    justify-center
  `,

  logo: `
    h-24
    w-auto
    object-contain
  `,

  title: `
    text-center
    text-2xl
    font-extrabold
    tracking-tight
    text-[var(--color-primary)]
  `,

  subtitle: `
    mt-2
    text-center
    text-sm
    leading-relaxed
    text-[var(--color-text-secondary)]
  `,

  form: `
    mt-8
    flex
    flex-col
    gap-5
  `,

  field: `
    flex
    flex-col
  `,

  actions: `
    mt-2
    flex
    flex-col
    gap-3
  `,

  forgotLink: `
    text-center
    text-sm
    font-semibold
    text-[var(--color-secondary)]
    transition
    hover:text-[var(--color-secondary-dark)]
  `,

  helperText: `
    mt-6
    text-center
    text-sm
    text-[var(--color-text-secondary)]
  `,

  registerLink: `
    font-bold
    text-[var(--color-primary)]
    transition
    hover:text-[var(--color-secondary)]
  `
} as const;
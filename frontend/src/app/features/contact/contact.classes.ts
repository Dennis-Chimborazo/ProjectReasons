export const ContactClasses = {
  // SOLUCIÓN: Cambiamos py-12 por pt-32 y pb-12 para esquivar el Navbar manteniendo el centrado elástico
  mainWrapper: `
    min-h-[70vh]
    bg-[var(--color-background)]
    flex
    items-center
    justify-center
    pt-32
    pb-12
    px-4
    sm:px-6
    lg:px-8
  `,

  gridContainer: `
    max-w-6xl
    w-full
    bg-[var(--color-background)]
    rounded-3xl
    shadow-xl
    border
    border-[var(--color-border)]
    overflow-hidden
    grid
    grid-cols-1
    lg:grid-cols-12
  `,

  infoPanel: `
    hidden       
    lg:flex
    lg:col-span-5
    bg-[var(--color-primary)]
    p-8
    sm:p-12
    text-white
    flex
    flex-col
    justify-between
    relative
    overflow-hidden
  `,

  infoTitle: `
    text-2xl
    sm:text-3xl
    font-extrabold
    tracking-tight
    text-white
    mb-3
  `,

  infoSubtitle: `
    text-slate-300
    text-sm
    leading-relaxed
    mb-8
  `,

  infoItem: `
    flex
    items-start
    gap-4
    mb-6
    group
  `,

  infoIconWrapper: `
    w-10
    h-10
    rounded-xl
    bg-[var(--color-secondary)]/20
    border
    border-[var(--color-secondary)]/30
    flex
    items-center
    justify-center
    text-[var(--color-secondary)]
    text-lg
    shrink-0
    group-hover:bg-[var(--color-secondary)]
    group-hover:text-white
    transition-all
    duration-300
  `,

  infoItemTitle: `
    text-xs
    font-bold
    text-slate-400
    uppercase
    tracking-wider
  `,

  infoItemValue: `
    text-sm
    font-medium
    text-slate-100
  `,

  infoLink: `
    hover:underline
    text-[var(--color-secondary)]
    font-semibold
    transition-colors
    duration-200
  `,

  infoFooter: `
    pt-6
    border-t
    border-slate-700/50
    text-xs
    text-slate-400
  `,

  decorCircle: `
    absolute
    -right-16
    -bottom-16
    w-48
    h-48
    bg-[var(--color-secondary)]/10
    rounded-full
    blur-2xl
  `,

  formPanel: `
    lg:col-span-7
    p-8
    sm:p-12
    flex
    flex-col
    justify-center
    bg-[var(--color-background)]
  `,

  formTitle: `
    text-2xl
    font-bold
    text-[var(--color-text-primary)]
    mb-1
  `,

  formSubtitle: `
    text-[var(--color-text-secondary)]
    text-xs
    sm:text-sm
    mb-6
  `,

  formLayout: `
    space-y-5
  `,

  fieldGroup: `
    flex
    flex-col
    gap-1.5
  `,

  label: `
    text-xs
    font-bold
    text-[var(--color-text-primary)]/80
    uppercase
    tracking-wide
  `,

  input: `
    w-full
    px-4
    py-3
    bg-[var(--color-surface)]
    border
    border-[var(--color-border)]
    rounded-xl
    text-sm
    text-[var(--color-text-primary)]
    placeholder:text-[var(--color-text-muted)]
    outline-none
    transition-all
    duration-200
    focus:border-[var(--color-border-focus)]
    focus:ring-2
    focus:ring-[var(--color-secondary-light)]
    focus:bg-[var(--color-background)]
  `,

  textarea: `
    w-full
    px-4
    py-3
    bg-[var(--color-surface)]
    border
    border-[var(--color-border)]
    rounded-xl
    text-sm
    text-[var(--color-text-primary)]
    placeholder:text-[var(--color-text-muted)]
    outline-none
    resize-none
    h-32
    transition-all
    duration-200
    focus:border-[var(--color-border-focus)]
    focus:ring-2
    focus:ring-[var(--color-secondary-light)]
    focus:bg-[var(--color-background)]
  `,

  inputError: `
    border-[var(--color-error)]
    focus:border-[var(--color-error)]
    focus:ring-red-100
    bg-red-50/10
  `,

  errorText: `
    text-xs
    font-semibold
    text-[var(--color-error)]
    mt-1
    flex
    items-center
    gap-1
  `,

  submitBtn: `
    w-full
    mt-2
    inline-flex
    items-center
    justify-center
    gap-2
    px-6
    py-3.5
    text-sm
    font-bold
    text-white
    bg-[var(--color-secondary)]
    rounded-xl
    hover:bg-[var(--color-secondary-dark)]
    active:scale-[0.98]
    transition-all
    duration-200
    cursor-pointer
    shadow-md
    shadow-[var(--color-secondary)]/10
    disabled:opacity-50
    disabled:cursor-not-allowed
    disabled:pointer-events-none
  `
} as const;
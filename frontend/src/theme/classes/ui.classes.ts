export const UiClasses = {
  buttonBase: `
    inline-flex
    items-center
    justify-center
    gap-2
    rounded-xl
    px-5
    py-2.5
    text-sm
    font-semibold
    transition
    active:scale-95
    disabled:cursor-not-allowed
    disabled:opacity-60
  `,

  buttonPrimary: `
    bg-[var(--color-primary)]
    text-white
    hover:bg-[var(--color-primary-dark)]
  `,

  buttonSecondary: `
    bg-[var(--color-secondary)]
    text-white
    hover:bg-[var(--color-secondary-dark)]
  `,

  buttonOutline: `
    border
    border-[var(--color-primary)]
    bg-transparent
    text-[var(--color-primary)]
    hover:bg-[var(--color-primary)]
    hover:text-white
  `,

  buttonGhost: `
    bg-transparent
    text-[var(--color-primary)]
    hover:bg-[var(--color-surface)]
  `,

  input: `
    w-full
    rounded-xl
    border
    border-[var(--color-border)]
    bg-white
    px-4
    py-2.5
    text-sm
    text-[var(--color-text-primary)]
    outline-none
    transition
    placeholder:text-[var(--color-text-muted)]
    focus:border-[var(--color-border-focus)]
    focus:ring-2
    focus:ring-[var(--color-secondary)]/20
    disabled:cursor-not-allowed
    disabled:bg-slate-100
    disabled:text-slate-400
  `,

  inputError: `
    border-[var(--color-error)]
    focus:border-[var(--color-error)]
    focus:ring-[var(--color-error)]/20
  `,

  label: `
    mb-1
    block
    text-sm
    font-semibold
    text-[var(--color-text-primary)]
  `,

  errorText: `
    mt-1
    text-xs
    font-medium
    text-[var(--color-error)]
  `
} as const;
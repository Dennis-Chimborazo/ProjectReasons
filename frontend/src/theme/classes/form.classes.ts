export const FormClasses = {
  input: `
    w-full
    rounded-xl
    border
    border-[var(--color-border)]
    bg-white
    px-4
    py-2.5
    text-sm
    outline-none
    placeholder:text-[var(--color-text-muted)]
    focus:border-[var(--color-border-focus)]
    focus:ring-2
    focus:ring-[var(--color-secondary)]/20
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
    text-[var(--color-error)]
  `
} as const;
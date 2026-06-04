export const TextareaClasses = {
  textarea: `
    w-full
    min-h-[100px]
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
    resize-y
  `,

  textareaError: `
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

  hint: `
    mt-1
    block
    text-xs
    text-[var(--color-text-muted)]
  `,

  errorText: `
    mt-1
    text-xs
    font-medium
    text-[var(--color-error)]
  `
} as const;
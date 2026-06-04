export const ModalClasses = {
  backdrop: `
    fixed
    inset-0
    z-50
    flex
    items-center
    justify-center
    px-4
    py-6
    bg-black/60
    backdrop-blur-sm
    overflow-y-auto
  `,

  contentWrapper: `
    relative
    w-full
    max-h-[92vh]
    rounded-2xl
    bg-[var(--color-surface)]
    border
    border-[var(--color-border)]
    shadow-2xl
    flex
    flex-col
    overflow-hidden
  `,

  header: `
    flex
    items-center
    justify-between
    gap-4
    px-6
    py-4
    shrink-0
    border-b
    border-[var(--color-border)]
    bg-[var(--color-surface)]
  `,

  title: `
    text-lg
    font-bold
    tracking-tight
    text-[var(--color-text-primary)]
  `,

  closeButton: `
    inline-flex
    items-center
    justify-center
    rounded-lg
    p-2
    text-[var(--color-text-muted)]
    hover:text-[var(--color-text-primary)]
    hover:bg-[var(--color-surface-hover)]
    transition-colors
    focus:outline-none
  `,

  body: `
    flex-1
    min-h-0
    overflow-y-auto
    bg-[var(--color-surface)]
  `,
} as const;
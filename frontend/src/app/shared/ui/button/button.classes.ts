export const ButtonClasses = {
  // Base común para todos los botones
  base: `
    inline-flex
    items-center
    justify-center
    gap-2
    rounded-xl
    px-4 py-2.5
    text-sm
    font-semibold
    transition-all
    duration-200
    cursor-pointer
    disabled:cursor-not-allowed
    disabled:opacity-50
    transform
    active:scale-[0.98]
    select-none
  `,

  // Variantes clásicas genéricas
  variants: {
    primary: 'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] shadow-sm',
    secondary: 'bg-[var(--color-surface)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:bg-[var(--color-surface-hover)]',
    outline: 'bg-transparent text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:bg-[var(--color-surface-hover)]',
    ghost: 'bg-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]'
  },

  // 🚀 ESTILOS SEMÁNTICOS PROPIOS (Sincronizados con tus variables CSS)
  purposes: {
    add: `
      text-white 
      bg-[var(--color-secondary)] 
      border border-[var(--color-secondary)] 
      hover:bg-[var(--color-secondary-dark)] 
      hover:border-[var(--color-secondary-dark)] 
      shadow-sm hover:shadow-md
    `,
    cancel: `
      text-[var(--color-text-secondary)] 
      bg-[var(--color-surface)] 
      border border-[var(--color-border)] 
      hover:bg-red-50 
      hover:text-[var(--color-error)] 
      hover:border-red-200
    `,
    edit: `
      text-[var(--color-primary)] 
      bg-[var(--color-surface)] 
      border border-[var(--color-border)] 
      hover:bg-[var(--color-surface-hover)] 
      hover:border-[var(--color-border-focus)]
    `,
   save: `
      text-white 
      bg-blue-600 
      border border-blue-600 
      hover:bg-blue-700 
      hover:border-blue-700
      shadow-sm hover:shadow-md
    `,
    delete: `
      text-[var(--color-error)] 
      bg-red-50 
      border border-red-100 
      hover:bg-[var(--color-error)] 
      hover:text-white
    `
  }
} as const;

export type ButtonPurpose = 'add' | 'cancel' | 'edit' | 'save' | 'delete';
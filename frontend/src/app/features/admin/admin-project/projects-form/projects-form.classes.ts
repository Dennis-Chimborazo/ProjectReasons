export const ProjectsFormClasses = {
  form: `
    flex
    flex-col
    h-full
    min-h-0
  `,

  formBody: `
    flex-1
    min-h-0
    overflow-y-auto
    px-7
    py-6
  `,

  formGrid: `
    grid
    grid-cols-1
    xl:grid-cols-[1fr_1fr]
    gap-x-10
    gap-y-5
    w-full
  `,

  column: `
    flex
    flex-col
    gap-5
    min-w-0
  `,

  fieldGroup: `
    flex
    flex-col
    gap-2
    min-w-0
  `,

  textarea: `
    w-full
    min-h-[116px]
    rounded-xl
    border
    border-[var(--color-border)]
    bg-[var(--color-background)]
    px-4
    py-3
    text-sm
    leading-relaxed
    text-[var(--color-text-primary)]
    placeholder:text-[var(--color-text-muted)]
    outline-none
    resize-none
    transition-all
    duration-200
    focus:border-[var(--color-border-focus)]
    focus:ring-2
    focus:ring-[var(--color-secondary-light)]
    disabled:opacity-50
  `,

  textareaLarge: `
    min-h-[170px]
  `,

  textareaError: `
    border-[var(--color-error)]
    focus:border-[var(--color-error)]
    focus:ring-red-100
  `,

  hint: `
    text-xs
    leading-relaxed
    text-[var(--color-text-muted)]
  `,

  errorText: `
    text-xs
    font-medium
    text-[var(--color-error)]
  `,

  imageArea: `
    flex
    flex-col
    gap-2
    min-h-[360px]
  `,

  fileUploadZone: `
    w-full
    min-h-[330px]
    flex
    items-center
    justify-center
    rounded-2xl
    border-2
    border-dashed
    px-6
    py-6
    transition-all
    duration-200
    cursor-pointer
  `,

  fileUploadIdle: `
    border-[var(--color-border)]
    bg-[var(--color-background)]
    hover:border-[var(--color-secondary)]
    hover:bg-[var(--color-surface-hover)]
  `,

  fileUploadActive: `
    border-[var(--color-secondary)]
    bg-[var(--color-secondary-light)]
  `,

  uploadContent: `
    flex
    flex-col
    items-center
    justify-center
    gap-2
    text-center
    max-w-xs
  `,

  uploadBadge: `
    text-xs
    font-bold
    uppercase
    tracking-[0.2em]
    text-[var(--color-text-muted)]
  `,

  uploadText: `
    text-sm
    leading-relaxed
    text-[var(--color-text-secondary)]
  `,

  uploadLink: `
    font-bold
    text-[var(--color-secondary-dark)]
  `,

  uploadHelp: `
    text-xs
    leading-relaxed
    text-[var(--color-text-muted)]
  `,

  previewContainer: `
    relative
    w-full
    min-h-[330px]
    rounded-2xl
    overflow-hidden
    border
    border-[var(--color-border)]
    bg-[var(--color-surface)]
  `,

  previewImage: `
    w-full
    h-full
    min-h-[330px]
    object-cover
  `,

  btnRemovePreview: `
    absolute
    top-3
    right-3
    rounded-xl
    bg-[var(--color-error)]
    px-3
    py-1.5
    text-xs
    font-bold
    text-white
    shadow-lg
    transition-all
    duration-200
    hover:brightness-95
    active:scale-95
  `,

  footerActions: `
    shrink-0
    flex
    flex-col-reverse
    sm:flex-row
    sm:items-center
    sm:justify-center
    gap-3
    w-full
    px-7
    py-4
    border-t
    border-[var(--color-border)]
    bg-[var(--color-surface)]
  `
} as const;
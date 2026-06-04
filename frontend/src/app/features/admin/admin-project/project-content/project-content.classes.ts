  export const ProjectContentClasses = {
    container: `
      w-full
      min-h-screen
      bg-[var(--color-background)]
      text-[var(--color-text-primary)]
      space-y-6
    `,

    headerSection: `
      w-full
      flex flex-col
      gap-4
    `,

    titleWrapper: `
      flex flex-col
      gap-1
      min-w-0
    `,

    title: `
      text-2xl
      sm:text-3xl
      font-bold
      tracking-tight
      text-[var(--color-primary)]
    `,

    subtitle: `
      text-sm
      text-[var(--color-text-secondary)]
    `,

    topBar: `
      w-full
      flex flex-col
      xl:flex-row
      xl:items-center
      xl:justify-between
      gap-4
      bg-[linear-gradient(135deg,var(--gradient-start)_0%,var(--color-surface)_55%,var(--gradient-end)_100%)]
      p-4
      sm:p-5
      rounded-2xl
      border
      border-[var(--color-border)]
      shadow-sm
    `,

    actionsWrapper: `
      w-full
      flex flex-col
      sm:flex-row
      sm:items-center
      gap-3
      xl:w-auto
      xl:justify-end
    `,

    searchWrapper: `
      w-full
      sm:w-[320px]
      lg:w-[380px]
    `,

    buttonWrapper: `
      w-full
      sm:w-auto
    `,

    tableSection: `
      w-full
      relative
      rounded-2xl
      border
      border-[var(--color-border)]
      bg-[var(--color-background)]
      shadow-sm
      overflow-hidden
    `,

    loadingOverlay: `
      absolute
      inset-0
      z-10
      flex
      items-center
      justify-center
      rounded-2xl
      bg-white/75
      backdrop-blur-[2px]
    `,

    loadingText: `
      text-sm
      font-semibold
      text-[var(--color-primary)]
      animate-pulse
    `,

    badgeActive: `
      inline-flex
      items-center
      px-2.5 py-0.5
      rounded-full
      text-xs
      font-semibold
      bg-[var(--color-secondary-light)]
      text-[var(--color-secondary-dark)]
    `,

    badgeInactive: `
      inline-flex
      items-center
      px-2.5 py-0.5
      rounded-full
      text-xs
      font-semibold
      bg-red-50
      text-[var(--color-error)]
    `,

    actionsCell: `
      flex
      flex-col
      sm:flex-row
      sm:items-center
      gap-2
    `,

    btnEdit: `
      inline-flex
      items-center
      justify-center
      rounded-lg
      px-3 py-1.5
      text-xs
      font-semibold
      text-[var(--color-primary)]
      bg-[var(--color-surface)]
      border
      border-[var(--color-border)]
      hover:bg-[var(--color-surface-hover)]
      hover:border-[var(--color-border-focus)]
      transition-all
      duration-200
    `,
btnAdd: `
    inline-flex
    items-center
    justify-center
    rounded-xl
    px-4 py-2.5
    text-sm
    font-bold
    text-white
    bg-[var(--color-secondary)]
    border
    border-[var(--color-secondary)]
    hover:bg-[var(--color-secondary-dark)]
    hover:border-[var(--color-secondary-dark)]
    shadow-sm
    hover:shadow-md
    transform
    active:scale-[0.98]
    transition-all
    duration-200
    cursor-pointer
  `,
    btnDelete: `
      inline-flex
      items-center
      justify-center
      rounded-lg
      px-3 py-1.5
      text-xs
      font-semibold
      text-[var(--color-error)]
      bg-red-50
      border
      border-red-100
      hover:bg-[var(--color-error)]
      hover:text-white
      transition-all
      duration-200
    `
  } as const;
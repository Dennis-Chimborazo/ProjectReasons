export const ProjectsInfoClasses = {
  container: `
    w-full
    min-h-screen
    bg-[var(--color-background)]
    text-[var(--color-text-primary)]
    pb-24
  `,

  // SOLUCIÓN: Incrementamos pt-8 a pt-28 para dar el margen de seguridad óptimo por debajo del Navbar
  topNav: `
    max-w-5xl
    mx-auto
    px-4
    sm:px-6
    pt-28
    pb-4
  `,

  btnBack: `
    inline-flex
    items-center
    gap-2
    text-xs
    font-black
    text-[var(--color-primary)]
    hover:text-[var(--color-secondary)]
    uppercase
    tracking-widest
    transition-colors
    duration-200
    cursor-pointer
  `,

  layoutGrid: `
    max-w-5xl
    mx-auto
    px-4
    sm:px-6
    grid
    grid-cols-1
    lg:grid-cols-3
    gap-10
  `,

  mainContent: `
    lg:col-span-2
    space-y-8
  `,

  title: `
    text-2xl
    sm:text-4xl
    font-black
    text-[var(--color-primary)]
    leading-tight
    tracking-tight
  `,

  imageBox: `
    w-full
    h-[240px]
    sm:h-[380px]
    rounded-3xl
    overflow-hidden
    border
    border-[var(--color-border)]
    bg-[var(--color-surface)]
    shadow-inner
  `,

  img: `
    w-full
    h-full
    object-cover
  `,

  sidebarCard: `
    bg-[var(--color-surface)]
    border
    border-[var(--color-border)]
    rounded-2xl
    p-6
    h-fit
    space-y-6
  `,

  sidebarTitle: `
    text-xs
    font-bold
    text-[var(--color-primary)]
    uppercase
    tracking-widest
    border-b
    border-[var(--color-border)]
    pb-3
  `,

  metaItem: `
    space-y-1
  `,

  metaLabel: `
    text-[10px]
    font-bold
    text-[var(--color-text-muted)]
    uppercase
    tracking-wider
  `,

  metaValue: `
    text-sm
    font-medium
    text-[var(--color-text-secondary)]
  `,

  sectionBlock: `
    p-6
    rounded-2xl
    border
    transition-all
    duration-300
  `,

  blockDescription: `
    bg-[var(--color-background)]
    border-[var(--color-border)]
  `,

  blockObjetives: `
    bg-[var(--color-surface)]
    border-l-4
    border-l-[var(--color-primary)]
    border-[var(--color-border)]
  `,

  blockResults: `
    bg-[var(--color-secondary-light)]
    border-l-4
    border-l-[var(--color-secondary)]
    border-[var(--color-border)]
  `,

  sectionTitle: `
    text-base
    font-bold
    text-[var(--color-primary)]
    uppercase
    tracking-wide
    mb-3
    flex
    items-center
    gap-2
  `,

  sectionText: `
    text-sm
    sm:text-base
    text-[var(--color-text-secondary)]
    leading-relaxed
    text-justify
  `,

  loadingBox: `
    w-full
    h-[70vh]
    flex
    items-center
    justify-center
  `,

  loadingSpinner: `
    text-xs
    font-bold
    tracking-widest
    text-[var(--color-secondary)]
    animate-pulse
  `
} as const;
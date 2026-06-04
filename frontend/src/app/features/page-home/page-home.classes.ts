export const PageHomeClasses = {
  container: `
    w-full
    min-h-screen
    bg-[var(--color-background)]
    text-[var(--color-text-primary)]
    pb-16
  `,

  // SOLUCIÓN: Incrementamos la altura base a h-[70vh] (antes 60vh) y añadimos pt-24 para empujar el texto centrado debajo del Navbar
  heroSection: `
    relative
    w-full
    h-[70vh]
    min-h-[480px]
    pt-24
    flex
    items-center
    justify-center
    bg-neutral-900
    overflow-hidden
    shadow-md
    border-b
    border-[var(--color-border)]
  `,

  heroImage: `
    absolute
    inset-0
    w-full
    h-full
    object-cover
    transition-transform
    duration-700
    hover:scale-105
  `,

  heroOverlay: `
    absolute
    inset-0
    bg-gradient-to-t
    from-slate-950/95
    via-slate-900/60
    to-transparent
  `,

  heroContent: `
    relative
    z-10
    max-w-5xl
    mx-auto
    px-4
    sm:px-6
    lg:px-8
    text-center
    text-white
    flex
    flex-col
    items-center
    gap-2
  `,

  heroTitle: `
    text-4xl
    sm:text-6xl
    font-black
    tracking-widest
    text-white
    drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]
    uppercase
  `,

  heroSubtitle: `
    text-xs
    sm:text-base
    font-semibold
    tracking-wide
    text-slate-300
    max-w-3xl
    leading-relaxed
  `,

  mainWrapper: `
    mx-auto
    w-full
    max-w-7xl
    px-4
    py-8
    sm:px-6
    lg:px-8
    grid
    grid-cols-1
    lg:grid-cols-3
    gap-8
    transition-all
    duration-300
  `,

  leftColumn: `
    lg:col-span-2
    flex
    flex-col
    gap-6
  `,

  cardSection: `
    bg-[linear-gradient(135deg,var(--gradient-start)_0%,var(--color-surface)_55%,var(--gradient-end)_100%)]
    p-4
    sm:p-6
    lg:p-8
    rounded-2xl
    border
    border-[var(--color-border)]
    shadow-sm
    hover:shadow-md
    transition-all
    duration-300
  `,

  sectionHeading: `
    text-xl
    sm:text-2xl
    font-bold
    tracking-tight
    text-[var(--color-primary)]
    mb-4
    pb-2
    border-b
    border-[var(--color-border)]
    flex
    items-center
    gap-2
  `,

  bodyText: `
    text-[var(--color-text-secondary)]
    text-sm
    sm:text-base
    leading-relaxed
    whitespace-pre-line
  `,

  objectivesGrid: `
    grid
    grid-cols-1
    sm:grid-cols-2
    gap-4
    mt-4
  `,

  objectiveItem: `
    flex
    gap-3
    bg-[var(--color-background)]/40
    border
    border-[var(--color-border)]
    p-4
    rounded-xl
    items-start
  `,

  objectiveIcon: `
    w-5
    h-5
    text-[var(--color-secondary)]
    shrink-0
    mt-0.5
  `,

  objectiveText: `
    text-sm
    text-[var(--color-text-primary)]
    font-medium
    leading-normal
  `,

  rightColumn: `
    flex
    flex-col
    gap-6
  `,

  domainBox: `
    bg-[var(--color-surface)]
    rounded-2xl
    p-6
    border
    border-[var(--color-border)]
    shadow-sm
  `,

  domainTitle: `
    text-xs
    font-bold
    tracking-widest
    text-[var(--color-secondary)]
    uppercase
    mb-2
  `,

  domainText: `
    text-sm
    font-semibold
    text-[var(--color-text-primary)]
    leading-relaxed
  `,

  lineCard: `
    bg-[var(--color-surface)]
    border
    border-[var(--color-border)]
    rounded-2xl
    p-5
    shadow-sm
    hover:border-[var(--color-border-focus)]
    transition-all
    duration-300
  `,

  lineTitle: `
    text-base
    font-bold
    text-[var(--color-primary)]
    tracking-tight
    leading-snug
    mb-2
    flex
    items-start
    gap-2
  `,

  lineBadge: `
    inline-block
    w-2.5
    h-2.5
    rounded-full
    bg-[var(--color-secondary)]
    shrink-0
    mt-1.5
  `,

  lineDescription: `
    text-xs
    text-[var(--color-text-secondary)]
    leading-relaxed
  `,

  loadingOverlay: `
    w-full
    h-[60vh]
    flex
    flex-col
    items-center
    justify-center
    bg-[var(--color-surface)]
    rounded-2xl
    border
    border-[var(--color-border)]
    animate-pulse
  `,

  loadingText: `
    text-sm
    font-semibold
    text-[var(--color-primary)]
    animate-pulse
  `
} as const;
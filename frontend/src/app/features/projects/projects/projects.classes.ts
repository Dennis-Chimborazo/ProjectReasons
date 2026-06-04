export const ProjectsClasses = {
  container: `
    w-full
    min-h-screen
    bg-[var(--color-background)]
    text-[var(--color-text-primary)]
    pb-20
  `,

  // SOLUCIÓN: Incrementamos pt a pt-32 para compensar el Navbar estático y dejamos pb-12 para balancear
  headerSection: `
    w-full
    pt-32
    pb-12
    bg-[linear-gradient(180deg,var(--color-surface)_0%,var(--color-background)_100%)]
    border-b
    border-[var(--color-border)]
    mb-12
  `,

  headerContent: `
    max-w-7xl
    mx-auto
    px-4
    sm:px-6
    lg:px-8
    text-center
    space-y-3
  `,

  badge: `
    inline-flex
    items-center
    gap-1.5
    px-3
    py-1
    rounded-full
    text-xs
    font-bold
    text-[var(--color-secondary)]
    bg-[var(--color-secondary-light)]
    uppercase
    tracking-wider
    mx-auto
  `,

  title: `
    text-3xl
    sm:text-5xl
    font-black
    tracking-tight
    text-[var(--color-primary)]
  `,

  subtitle: `
    text-sm
    sm:text-lg
    text-[var(--color-text-secondary)]
    max-w-3xl
    mx-auto
    leading-relaxed
  `,

  gridWrapper: `
    max-w-7xl
    mx-auto
    px-4
    sm:px-6
    lg:px-8
    grid
    grid-cols-1
    lg:grid-cols-2
    gap-8
  `,

  scrollSentinel: `
    w-full
    h-24
    flex
    items-center
    justify-center
    mt-12
  `,

  loadingText: `
    text-xs
    font-bold
    text-[var(--color-primary)]
    tracking-widest
    uppercase
    animate-pulse
    flex
    items-center
    gap-2
  `,

  endText: `
    text-xs
    font-semibold
    text-[var(--color-text-muted)]
    tracking-wider
    uppercase
    bg-[var(--color-surface)]
    px-4
    py-2
    rounded-lg
    border
    border-[var(--color-border)]
  `
} as const;
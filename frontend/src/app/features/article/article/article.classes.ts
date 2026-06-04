export const ArticleClasses = {
  container: `
    w-full
    min-h-screen
    bg-[var(--color-background)]
    text-[var(--color-text-primary)]
    pb-24
  `,

  // SOLUCIÓN DEFINITIVA: Cambiamos pt-16 por pt-32 (128px) para esquivar por completo el Navbar de REASONS
  headerSection: `
    w-full
    pt-32
    pb-12
    text-center
    space-y-4
  `,

  headerContent: `
    max-w-4xl
    mx-auto
    px-4
    sm:px-6
    lg:px-8
    flex
    flex-col
    items-center
    gap-3
  `,

  sectionBadge: `
    inline-block
    text-[10px]
    font-black
    bg-[var(--color-primary)]
    text-white
    px-3
    py-1
    rounded-md
    uppercase
    tracking-widest
  `,

  title: `
    text-3xl
    sm:text-5xl
    font-black
    tracking-tight
    text-[var(--color-primary)]
    leading-tight
  `,

  subtitle: `
    text-sm
    sm:text-base
    text-[var(--color-text-secondary)]
    max-w-2xl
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
    md:grid-cols-2
    lg:grid-cols-3
    gap-8
  `,

  scrollSentinel: `
    w-full
    h-20
    flex
    items-center
    justify-center
    mt-12
  `,

  loadingText: `
    text-xs
    font-bold
    tracking-widest
    text-[var(--color-secondary)]
    animate-pulse
    uppercase
  `,

  endText: `
    text-xs
    font-bold
    text-[var(--color-text-muted)]
    tracking-widest
    uppercase
    py-2
  `
} as const;
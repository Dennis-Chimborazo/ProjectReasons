export const MembersClasses = {
  container: `
    w-full
    min-h-screen
    bg-[var(--color-background)]
    text-[var(--color-text-primary)]
    pb-24
  `,

  // SOLUCIÓN: Ajustado de pt-16 a pt-32 para liberar el título del Navbar fijo
  headerSection: `
    w-full
    pt-32
    pb-12
    bg-[linear-gradient(180deg,var(--color-surface)_0%,var(--color-background)_100%)]
    text-center
    space-y-3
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
    sm:text-base
    text-[var(--color-text-secondary)]
    max-w-2xl
    mx-auto
    leading-relaxed
  `,

  gridWrapper: `
    max-w-6xl
    mx-auto
    px-4
    sm:px-6
    lg:px-8
    grid
    grid-cols-1
    sm:grid-cols-2
    lg:grid-cols-3
    gap-8
  `,

  memberCard: `
    group
    relative
    bg-[var(--color-surface)]
    border
    border-[var(--color-border)]
    rounded-2xl
    p-6
    pt-12
    flex
    flex-col
    items-center
    text-center
    transition-all
    duration-300
    hover:border-[var(--color-border-focus)]
    hover:shadow-md
    cursor-pointer
    mt-10
  `,

  avatarWrapper: `
    absolute
    -top-10
    w-20
    h-20
    rounded-full
    overflow-hidden
    border-4
    border-[var(--color-background)]
    shadow-md
    bg-neutral-200
    transition-transform
    duration-300
    group-hover:scale-105
  `,

  avatarImg: `
    w-full
    h-full
    object-cover
  `,

  roleTag: `
    text-[10px]
    font-extrabold
    tracking-widest
    uppercase
    px-2.5
    py-1
    rounded-md
    mb-2
    bg-[var(--color-secondary-light)]
    text-[var(--color-secondary-dark)]
  `,

  memberName: `
    text-base
    sm:text-lg
    font-black
    text-[var(--color-primary)]
    line-clamp-1
  `,

  memberBioSnippet: `
    text-xs
    text-[var(--color-text-secondary)]
    line-clamp-2
    mt-2
    mb-4
    leading-relaxed
    h-8
  `,

  actionRow: `
    w-full
    pt-3
    border-t
    border-[var(--color-border)]/60
    flex
    items-center
    justify-center
    gap-4
  `,

  iconLink: `
    p-2
    rounded-lg
    text-[var(--color-text-secondary)]
    hover:text-[var(--color-primary)]
    hover:bg-[var(--color-surface-hover)]
    transition-colors
    duration-200
  `,

  orcidLink: `
    p-2
    rounded-lg
    text-[var(--color-text-muted)]
    hover:text-[#A62628]
    hover:bg-[#A62628]/5
    transition-colors
    duration-200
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
    text-[var(--color-secondary)]
    tracking-widest
    uppercase
    animate-pulse
  `,

  endText: `
    text-xs
    font-bold
    text-[var(--color-text-muted)]
    tracking-widest
    uppercase
  `
} as const;
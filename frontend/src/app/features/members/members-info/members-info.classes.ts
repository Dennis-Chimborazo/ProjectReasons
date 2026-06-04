export const MembersInfoClasses = {
  container: `
    w-full
    min-h-screen
    bg-[var(--color-background)]
    text-[var(--color-text-primary)]
    pb-24
  `,

  // SOLUCIÓN: Incrementamos pt-8 a pt-28 para dar el margen de seguridad óptimo por debajo del Navbar
  topNav: `
    max-w-4xl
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
    text-[var(--color-text-secondary)]
    hover:text-[var(--color-primary)]
    uppercase
    tracking-widest
    transition-colors
    duration-200
    cursor-pointer
  `,

  profileCard: `
    max-w-4xl
    mx-auto
    px-4
    sm:px-6
  `,

  profileHeader: `
    flex
    flex-col
    md:flex-row
    items-center
    gap-6
    pb-8
    border-b
    border-[var(--color-border)]
    mb-8
  `,

  largeAvatar: `
    w-32
    h-32
    sm:w-40
    sm:h-40
    rounded-2xl
    overflow-hidden
    border
    border-[var(--color-border)]
    shadow-sm
    bg-[var(--color-surface)]
    shrink-0
  `,

  img: `
    w-full
    h-full
    object-cover
  `,

  infoMeta: `
    flex-1
    text-center
    md:text-left
    space-y-2
  `,

  positionBadge: `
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

  fullName: `
    text-2xl
    sm:text-3xl
    font-black
    text-[var(--color-primary)]
    tracking-tight
  `,

  emailLink: `
    text-sm
    font-medium
    text-[var(--color-text-secondary)]
    hover:text-[var(--color-secondary)]
    transition-colors
    duration-200
    block
  `,

  bodySection: `
    space-y-4
  `,

  sectionTitle: `
    text-xs
    font-extrabold
    text-[var(--color-text-muted)]
    uppercase
    tracking-widest
    border-l-2
    border-l-[var(--color-secondary)]
    pl-2
  `,

  bioBox: `
    bg-[var(--color-surface)]
    border
    border-[var(--color-border)]
    rounded-xl
    p-6
    shadow-inner
  `,

  bioText: `
    text-sm
    sm:text-base
    text-[var(--color-text-secondary)]
    leading-relaxed
    text-justify
    whitespace-pre-line
  `,

  badgeRow: `
    flex
    flex-wrap
    gap-4
    pt-4
  `,

  orcidBadgeButton: `
    inline-flex
    items-center
    gap-2
    px-4
    py-2.5
    rounded-xl
    bg-[#A62628]/5
    border
    border-[#A62628]/20
    text-xs
    font-bold
    text-[#A62628]
    hover:bg-[#A62628]/10
    transition-all
    duration-200
  `,

  loadingBox: `
    w-full
    h-[60vh]
    flex
    items-center
    justify-center
  `,

  loadingText: `
    text-xs
    font-bold
    tracking-widest
    text-[var(--color-primary)]
    animate-pulse
  `
} as const;
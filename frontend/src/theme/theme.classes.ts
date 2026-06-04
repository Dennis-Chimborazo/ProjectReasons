export const ThemeClasses = {
  page: `
    min-h-screen
    bg-[var(--color-background)]
    text-[var(--color-text-primary)]
  `,

  pageSoft: `
    min-h-screen
    bg-[var(--color-surface)]
    text-[var(--color-text-primary)]
  `,

  container: `
    mx-auto
    w-full
    max-w-7xl
    px-4
    sm:px-6
    lg:px-8
  `,

  card: `
    rounded-2xl
    border
    border-[var(--color-border)]
    bg-white
    p-6
    shadow-sm
  `,

  buttonPrimary: `
    rounded-xl
    bg-[var(--color-primary)]
    px-5
    py-2.5
    text-sm
    font-semibold
    text-white
    transition
    hover:bg-[var(--color-primary-dark)]
    active:scale-95
  `,

  buttonSecondary: `
    rounded-xl
    bg-[var(--color-secondary)]
    px-5
    py-2.5
    text-sm
    font-semibold
    text-white
    transition
    hover:bg-[var(--color-secondary-dark)]
    active:scale-95
  `,

  input: `
    w-full
    rounded-xl
    border
    border-[var(--color-border)]
    bg-white
    px-4
    py-2.5
    text-sm
    outline-none
    placeholder:text-[var(--color-text-muted)]
    focus:border-[var(--color-border-focus)]
    focus:ring-2
    focus:ring-[var(--color-secondary)]/20
  `,

  navbar: `
    sticky
    top-0
    z-40
    w-full
    border-b
    border-[var(--color-border)]
    bg-white/95
    shadow-sm
    backdrop-blur-md
  `,

  navbarContainer: `
    mx-auto
    flex
    h-24
    max-w-7xl
    items-center
    justify-between
    px-4
    sm:px-6
    lg:px-8
  `,

  navbarLogo: `
    h-16
    w-auto
    object-contain
    transition
    hover:scale-105
  `,

  navbarMenu: `
    hidden
    items-center
    gap-8
    lg:flex
  `,

  navbarLink: `
    relative
    text-sm
    font-extrabold
    uppercase
    tracking-wide
    text-slate-800
    transition
    hover:text-[var(--color-secondary)]
    after:absolute
    after:-bottom-2
    after:left-0
    after:h-0.5
    after:w-0
    after:bg-[var(--color-secondary)]
    after:transition-all
    hover:after:w-full
  `,

  navbarLinkActive: `
    text-[var(--color-secondary)]
    after:w-full
  `,

  navbarIconButton: `
    hidden
    rounded-xl
    border
    border-slate-300
    p-3
    text-[var(--color-primary)]
    transition
    hover:border-[var(--color-secondary)]
    hover:bg-[var(--color-surface)]
    lg:flex
  `,

  mobileLogoButton: `
    flex
    items-center
    lg:hidden
  `,

  sidebarOverlay: `
    fixed
    inset-0
    z-50
    bg-black/40
    backdrop-blur-sm
    lg:hidden
  `,

  sidebarPanel: `
    fixed
    left-0
    top-0
    z-50
    h-screen
    w-80
    max-w-[85%]
    bg-[var(--color-primary)]
    p-6
    text-white
    shadow-2xl
    lg:hidden
  `,

  sidebarLink: `
    flex
    items-center
    rounded-2xl
    px-4
    py-3
    text-sm
    font-bold
    uppercase
    tracking-wide
    text-white/90
    transition
    hover:bg-white/10
    hover:text-[var(--color-secondary-light)]
  `,

  footer: `
    mt-auto
    bg-[var(--color-primary)]
    px-4
    pt-12
    pb-6
    text-white
  `,

  footerContainer: `
    mx-auto
    grid
    max-w-7xl
    grid-cols-1
    gap-8
    border-b
    border-slate-700
    pb-8
    md:grid-cols-2
    lg:grid-cols-3
  `,

  footerTitle: `
    text-lg
    font-semibold
    text-[var(--color-secondary)]
  `,

  footerText: `
    text-sm
    leading-relaxed
    text-[var(--color-text-muted)]
  `,

  footerIcon: `
    h-5
    w-5
    shrink-0
    text-[var(--color-secondary)]
  `,

  footerBottom: `
    mx-auto
    flex
    max-w-7xl
    flex-col
    items-center
    justify-between
    gap-4
    pt-6
    text-xs
    text-slate-400
    sm:flex-row
  `,

  footerLink: `
    underline-offset-4
    transition-colors
    hover:text-white
  `,
 body: `
  flex-1
  w-full
  bg-[var(--color-background)]
`,

bodyContainer: `
  mx-auto
  w-full
  max-w-7xl
  px-4
  py-6
  sm:px-6
  lg:px-8
`,
} as const;
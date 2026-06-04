export const NavbarClasses = {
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
  `
} as const;
export const NavbarClasses = {
  navbar: `
    fixed
    top-0
    left-0
    z-50
    w-full
    border-b
    border-[var(--color-border)]
    bg-[linear-gradient(180deg,rgba(255,255,255,0.92)_0%,rgba(248,250,252,0.92)_55%,rgba(241,245,249,0.92)_100%)]
    backdrop-blur-md
    shadow-sm
  `,

  navbarContainer: `
    mx-auto
    flex
    h-20
    items-center
    justify-between
    px-4
    sm:px-6
    lg:px-8
    max-w-7xl
    relative
  `,

  navbarBrandGroup: `
    flex
    items-center
    min-w-0
    flex-1
    lg:flex-none
  `,

  navbarLogo: `
    h-14
    w-auto
    object-contain
    transition
    hover:scale-105
    drop-shadow-[0_0_12px_rgba(63,163,53,0.15)]
    shrink-0
  `,

  mobileLogoButton: `
    lg:hidden
    flex
    items-center
    justify-start
    transition
    active:scale-95
    shrink-0
    min-w-0
    max-w-full
  `,

  mobileBrandInfo: `
    flex
    flex-col
    justify-center
    border-l-2
    border-[var(--color-border)]
    pl-3
    ml-3
    min-w-0
    max-w-[260px]
  `,

  mobileBrandTitle: `
    text-sm
    font-black
    tracking-wider
    text-[var(--color-secondary-dark)]
    leading-none
    text-left
  `,

  mobileBrandText: `
    text-[10px]
    font-semibold
    text-[var(--color-text-muted)]
    leading-tight
    mt-1
    text-left
    whitespace-normal
  `,

  navbarBrandInfo: `
    hidden
    lg:flex
    flex-col
    justify-center
    border-l-2
    border-[var(--color-border)]
    pl-4
    ml-4
    min-w-0
  `,

  navbarBrandTitle: `
    text-sm
    font-black
    tracking-wider
    text-[var(--color-secondary-dark)]
    leading-none
  `,

  navbarBrandText: `
    text-xs
    font-semibold
    text-[var(--color-text-muted)]
    leading-tight
    max-w-[360px]
    mt-1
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
    text-[var(--color-text-primary)]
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

  navbarLoginButton: `
    hidden
    lg:flex
    items-center
    justify-center
    rounded-xl
    border
    border-[var(--color-border)]
    px-4
    py-2.5
    text-sm
    font-extrabold
    text-[var(--primary-dark,#0F2D3D)]
    bg-[var(--color-background)]/60
    transition
    hover:border-[var(--color-secondary)]
    hover:bg-[var(--color-secondary-light)]
    hover:text-[var(--color-secondary-dark)]
    active:scale-95
  `
} as const;
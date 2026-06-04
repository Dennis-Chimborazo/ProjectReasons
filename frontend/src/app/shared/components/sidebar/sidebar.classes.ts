export const SidebarClasses = {
  sidebarOverlay: `
    fixed
    inset-0
    z-50
    bg-black/50
    backdrop-blur-sm
    lg:hidden
  `,

  sidebarPanel: `
    fixed
    left-0
    top-0
    z-50
    h-screen
    w-72
    flex
    flex-col
    p-6
    bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(248,250,252,0.98)_55%,rgba(241,245,249,0.98)_100%)]
    border-r
    border-[var(--color-border)]
    text-[var(--color-text-primary)]
    shadow-2xl
    lg:hidden
    transition-all
    duration-300
  `,

  sidebarHeader: `
    mb-6
    flex
    items-center
    justify-center
    relative
    w-full
    pb-5
    border-b
    border-[var(--color-border)]
  `,

  sidebarLogo: `
    h-16
    w-auto
    object-contain
    transition
    hover:scale-105
    drop-shadow-[0_0_14px_rgba(63,163,53,0.25)]
  `,

  sidebarCloseButton: `
    absolute
    top-0
    right-0
    rounded-xl
    border
    border-[var(--color-border)]
    w-9
    h-9
    flex
    items-center
    justify-center
    text-[var(--color-text-primary)]
    bg-[var(--color-background)]/80
    transition
    hover:border-[var(--color-error)]
    hover:bg-red-500/10
    hover:text-[var(--color-error)]
    active:scale-95
  `,

  sidebarNav: `
    flex-1
    flex
    flex-col
    gap-2
    overflow-y-auto
    pr-1
  `,

  sidebarLink: `
    flex
    items-center
    px-4
    py-3
    rounded-xl
    text-sm
    font-extrabold
    uppercase
    tracking-wide
    text-[var(--color-text-secondary)]
    hover:text-[var(--color-primary)]
    hover:bg-[var(--color-surface-hover)]
    hover:translate-x-1
    transition-all
    duration-200
    cursor-pointer
  `,

  sidebarLinkActive: `
    bg-[var(--color-secondary-light)]
    text-[var(--primary-dark,#0F2D3D)]
    font-bold
    border-l-4
    border-[var(--color-secondary)]
    pl-3
    shadow-[0_8px_20px_rgba(63,163,53,0.16)]
  `,

  sidebarLoginButton: `
    mt-5
    w-full
    rounded-xl
    border
    border-[var(--color-secondary)]
    bg-[var(--color-secondary-light)]
    px-4
    py-3
    text-sm
    font-black
    tracking-wide
    text-[var(--color-secondary-dark)]
    transition-all
    duration-200
    hover:bg-[var(--color-secondary)]
    hover:text-white
    active:scale-95
  `
} as const;
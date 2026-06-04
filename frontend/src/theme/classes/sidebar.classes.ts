export const SidebarClasses = {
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
    border-r
    border-[var(--color-border)]
    bg-white
    p-6
    text-[var(--color-text-primary)]
    shadow-2xl
    lg:hidden
  `,

  sidebarHeader: `
    mb-8
    flex
    items-center
    justify-between
  `,

  sidebarLogo: `
    h-16
    w-auto
    object-contain
  `,

  sidebarCloseButton: `
    rounded-xl
    border
    border-[var(--color-border)]
    px-3
    py-2
    text-[var(--color-primary)]
    transition
    hover:border-[var(--color-secondary)]
    hover:bg-[var(--color-surface)]
    hover:text-[var(--color-secondary)]
  `,

  sidebarNav: `
    flex
    flex-col
    gap-2
  `,

  sidebarLink: `
    relative
    flex
    items-center
    rounded-2xl
    px-4
    py-3
    text-sm
    font-extrabold
    uppercase
    tracking-wide
    text-slate-800
    transition
    hover:bg-[var(--color-surface)]
    hover:text-[var(--color-secondary)]
  `,

  sidebarLinkActive: `
    bg-[var(--color-surface)]
    text-[var(--color-secondary)]
  `,

  sidebarInfoBox: `
    mt-8
    rounded-2xl
    border
    border-[var(--color-border)]
    bg-[var(--color-surface)]
    p-4
  `,

  sidebarInfoTitle: `
    text-sm
    font-bold
    text-[var(--color-secondary)]
  `,

  sidebarInfoText: `
    mt-1
    text-xs
    leading-relaxed
    text-[var(--color-text-secondary)]
  `
} as const;
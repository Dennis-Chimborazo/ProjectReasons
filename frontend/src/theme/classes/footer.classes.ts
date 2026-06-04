export const FooterClasses = {
  footer: `
    mt-auto
    bg-[var(--color-primary)]
    px-4
    pt-6
    pb-4
    text-white
  `,

  footerContainer: `
    mx-auto
    grid
    max-w-7xl
    grid-cols-1
    gap-5
    border-b
    border-white/10
    pb-5
    md:grid-cols-2
    lg:grid-cols-3
  `,

  footerTitle: `
    text-sm
    font-bold
    tracking-wide
    text-[var(--color-secondary)]
  `,

  footerText: `
    text-xs
    leading-relaxed
    text-slate-400
  `,

  footerIcon: `
    h-4
    w-4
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
    gap-3
    pt-4
    text-[11px]
    text-slate-400
    sm:flex-row
  `,

  footerLink: `
    transition-colors
    hover:text-white
  `
} as const;
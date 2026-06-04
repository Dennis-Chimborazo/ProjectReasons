export const FooterClasses = {
  footer: `
    mt-auto
    bg-[var(--color-primary)]
    px-4
    py-3.5
    md:py-6
    text-white
    border-t
    border-white/10
  `,

  // Cambiado a flex-row para poner la marca al lado de la información en móvil
  containerMobile: `
    flex
    flex-row
    items-stretch
    gap-4
    border-b
    border-white/10
    pb-3.5
    md:hidden
  `,

  containerWeb: `
    mx-auto
    max-w-7xl
    hidden
    md:grid
    grid-cols-2
    lg:grid-cols-3
    gap-5
    border-b
    border-white/10
    pb-5
  `,

  metaSectionsMobile: `
    flex
    flex-col
    justify-center
    gap-1.5
    flex-1
  `,

  brandSection: `
    flex
    flex-col
    gap-2
  `,

  footerTitle: `
    text-sm
    font-bold
    tracking-wide
    text-[var(--color-secondary)]
  `,

  footerText: `
    text-[11px]
    md:text-xs
    leading-tight
    text-slate-300
    flex
    items-center
    gap-2
  `,

  footerIcon: `
    h-3.5
    w-3.5
    shrink-0
    text-[var(--color-secondary)]
  `,

  footerBottom: `
    mx-auto
    max-w-7xl
    flex
    flex-col-reverse
    sm:flex-row
    items-center
    justify-between
    gap-2.5
    pt-2.5
    text-[10px]
    md:text-[11px]
    text-slate-400
  `,

  copyrightTextMobile: `
    block
    md:hidden
  `,

  copyrightTextWeb: `
    hidden
    md:block
  `,

  legalLinks: `
    flex
    gap-4
  `,

  footerLink: `
    transition-colors
    duration-150
    hover:text-[var(--color-secondary-light)]
  `
} as const;
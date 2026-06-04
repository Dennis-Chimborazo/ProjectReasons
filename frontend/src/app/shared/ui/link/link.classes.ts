export const LinkClasses = {
  base: `
    inline-flex
    items-center
    justify-center
    text-sm
    font-medium
    transition
    duration-200
    cursor-pointer
  `,

  navbar: `
    px-3
    py-2
    rounded-xl
    text-[var(--color-text-primary)]
    hover:bg-[var(--color-primary)]/10
    hover:text-[var(--color-primary)]
  `,

  navbarActive: `
    bg-[var(--color-primary)]/10
    text-[var(--color-primary)]
  `,

  sidebar: `
    rounded-xl
    px-4
    py-3
    text-white/80
    hover:bg-white/10
    hover:text-white
  `
};
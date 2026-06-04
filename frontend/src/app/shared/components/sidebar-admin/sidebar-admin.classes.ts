export const SidebarAdminClasses = {
  aside: 'fixed top-0 left-0 z-50 w-64 h-screen flex flex-col justify-between p-6 bg-[linear-gradient(180deg,var(--gradient-start)_0%,var(--color-surface)_55%,var(--gradient-end)_100%)] border-r border-[var(--color-border)] text-[var(--color-text-primary)] shadow-xl transition-transform duration-300 ease-in-out lg:translate-x-0',

  backdrop: 'fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden',

  mobileTrigger: 'fixed top-4 left-4 z-50 lg:hidden p-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-primary)] shadow-md active:scale-95 transition-transform duration-200',

  header: 'flex items-center justify-center py-5 mb-6 border-b border-[var(--color-border)] relative',

  logo: 'h-20 w-auto object-contain drop-shadow-[0_0_14px_rgba(63,163,53,0.25)]',

  nav: 'flex-1 flex flex-col gap-2 overflow-y-auto pr-1',

  link: 'flex items-center px-4 py-3 rounded-xl text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-surface-hover)] hover:translate-x-1 transition-all duration-200 group',

  linkActive: 'bg-[var(--color-secondary-light)] text-[var(--color-primary)] font-bold border-l-4 border-[var(--color-secondary)] pl-3 shadow-[0_8px_20px_rgba(63,163,53,0.16)]',

  footer: 'pt-4 mt-auto border-t border-[var(--color-border)]',

  logoutButton: 'w-full flex items-center px-4 py-3 rounded-xl text-sm font-semibold text-[var(--color-error)] hover:text-white hover:bg-[var(--color-error)] hover:translate-x-1 transition-all duration-200 cursor-pointer group'
} as const;
export const AdminLayoutClasses = {
  // CORREGIDO: Línea plana para evitar el bloqueo del enrutador al cambiar de vista
  layout: 'min-h-screen w-full bg-[var(--color-background)] text-[var(--color-text-primary)] flex',

  // CORREGIDO: Espaciado superior adaptativo para móviles libre de saltos de carro
  body: 'min-h-screen w-full pt-16 lg:pt-0 lg:pl-64 bg-[var(--color-background)] flex flex-col',

  bodyContainer: 'w-full flex-1 px-4 py-6 sm:px-6 lg:px-8 flex flex-col',

  welcomeWrapper: 'flex-1 flex flex-col justify-center items-center max-w-4xl mx-auto w-full text-center py-12',

  welcomeHeader: 'mb-8 flex flex-col items-center gap-3',

  welcomeBadge: 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-[var(--color-secondary-light)] text-[var(--color-secondary-dark)] border border-[var(--color-secondary)]/20',

  welcomeTitle: 'text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--color-text-primary)] lg:text-5xl',

  welcomeSubtitle: 'mt-4 text-base sm:text-lg text-[var(--color-text-secondary)] max-w-2xl leading-relaxed',

  gridFeatures: 'grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mt-8',

  featureCard: 'p-5 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] text-left transition-all duration-300 hover:border-[var(--color-secondary)] hover:shadow-lg hover:shadow-[var(--color-secondary)]/5',

  featureIcon: 'w-10 h-10 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center text-lg mb-4',

  featureTitle: 'text-sm font-bold text-[var(--color-text-primary)] mb-1',

  featureText: 'text-xs text-[var(--color-text-muted)] leading-relaxed'
} as const;
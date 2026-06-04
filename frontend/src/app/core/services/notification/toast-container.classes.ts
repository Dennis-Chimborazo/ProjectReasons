export const ToastContainerClasses = {
  container: `
    fixed
    top-6
    left-1/2
    z-[9999]
    flex
    w-full
    max-w-md
    -translate-x-1/2
    justify-center
    px-4
    pointer-events-none
  `,

  toastBase: `
    pointer-events-auto
    flex
    w-full
    items-center
    gap-3
    rounded-2xl
    border
    px-5
    py-4
    shadow-2xl
    backdrop-blur-md
  `,

  toastVisible: `
    toast-enter
  `,

  toastHidden: `
    toast-exit
  `,

  iconWrapper: `
    flex
    h-9
    w-9
    shrink-0
    items-center
    justify-center
    rounded-full
    text-lg
    font-bold
  `,

  content: `
    flex-1
    min-w-0
  `,

  title: `
    text-sm
    font-bold
    leading-tight
  `,

  message: `
    mt-0.5
    text-sm
    leading-snug
  `,

  closeButton: `
    flex
    h-8
    w-8
    shrink-0
    items-center
    justify-center
    rounded-full
    text-lg
    font-bold
    opacity-70
    transition
    hover:opacity-100
    hover:bg-black/10
  `
};
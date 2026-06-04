export const TableClasses = {
  tableSection: `
    w-full
    relative
    rounded-2xl
    border
    border-slate-200
    bg-white
    shadow-sm
    overflow-hidden
  `,

  scrollWrapper: `
    overflow-x-auto
  `,

  table: `
    w-full
    min-w-[900px]
    border-collapse
  `,

  thead: `
    bg-slate-50
  `,

  th: `
    px-5
    py-4
    text-xs
    font-bold
    uppercase
    text-slate-500
    tracking-wider
  `,

  tr: `
    border-t
    border-slate-100
    hover:bg-slate-50
    transition-colors
    duration-150
  `,

  td: `
    px-5
    py-4
    text-sm
    text-slate-600
    align-middle
  `,

  actionsWrapper: `
    flex
    justify-end
    gap-2
  `,

  btnActionEdit: `
    inline-flex
    h-9
    w-9
    items-center
    justify-center
    rounded-xl
    border
    border-sky-200
    bg-sky-50
    text-sky-600
    transition-all
    duration-200
    hover:bg-sky-100
    hover:text-sky-700
    hover:shadow-sm
  `,

  btnActionDeactivate: `
    inline-flex
    h-9
    w-9
    items-center
    justify-center
    rounded-xl
    border
    border-red-200
    bg-red-50
    text-red-600
    transition-all
    duration-200
    hover:bg-red-100
    hover:text-red-700
    hover:shadow-sm
  `,

  btnActionActivate: `
    inline-flex
    h-9
    w-9
    items-center
    justify-center
    rounded-xl
    border
    border-emerald-200
    bg-emerald-50
    text-emerald-600
    transition-all
    duration-200
    hover:bg-emerald-100
    hover:text-emerald-700
    hover:shadow-sm
  `,

  icon: `
    block
    h-4
    w-4
    bg-current
  `,

  iconEdit: `
    [mask:url('/icons/edit.svg')_no-repeat_center/contain]
    [-webkit-mask:url('/icons/edit.svg')_no-repeat_center/contain]
  `,

  iconCancel: `
    [mask:url('/icons/cancel.svg')_no-repeat_center/contain]
    [-webkit-mask:url('/icons/cancel.svg')_no-repeat_center/contain]
  `,

  iconActivate: `
    [mask:url('/icons/activate.svg')_no-repeat_center/contain]
    [-webkit-mask:url('/icons/activate.svg')_no-repeat_center/contain]
  `,

  paginationFooter: `
    flex
    flex-col
    gap-3
    border-t
    border-slate-100
    px-5
    py-4
    md:flex-row
    md:items-center
    md:justify-between
    bg-white
  `,

  paginationInfo: `
    text-sm
    text-slate-500
  `,

  paginationActions: `
    flex
    items-center
    gap-2
  `,

  pageIndicator: `
    rounded-lg
    border
    border-slate-200
    px-4
    py-2
    text-sm
    font-semibold
    text-slate-700
    bg-white
    select-none
  `,

  btnPage: `
    rounded-lg
    border
    border-slate-200
    px-4
    py-2
    text-sm
    font-semibold
    text-slate-600
    bg-white
    hover:bg-slate-50
    transition-all
    active:scale-[0.98]
    disabled:cursor-not-allowed
    disabled:opacity-50
    disabled:active:scale-100
  `,

  loadingOverlay: `
    px-5
    py-10
    text-center
    text-sm
    font-medium
    text-slate-500
    animate-pulse
  `,

  emptyText: `
    px-5
    py-10
    text-center
    text-sm
    font-medium
    text-slate-500
  `
} as const;

export interface TableColumn {
  key: string;
  label: string;
  align?: 'left' | 'center' | 'right';
}
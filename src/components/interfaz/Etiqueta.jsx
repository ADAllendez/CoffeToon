import { getCategoryStyle } from '../../utils/estilosCategoria.js'

/** Etiqueta tipo "ticket de cine" para filtros y categorías. */
export default function Etiqueta({ children, color = 'butter', active = false, as = 'span', className = '', ...props }) {
  const Component = as
  const style = getCategoryStyle(color)
  return (
    <Component
      className={[
        'inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-[10px] border-3 border-ink px-4 text-sm font-bold uppercase tracking-wide',
        'transition-[transform,box-shadow,background-color] duration-200 ease-[var(--ease-boing)]',
        active ? `${style.bg} ${style.text} -translate-y-0.5 shadow-toon-sm` : 'bg-cream-light text-ink hover:-translate-y-0.5 hover:shadow-toon-sm',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </Component>
  )
}

import { MinusIcon, PlusIcon } from './Iconos.jsx'

/** Selector de cantidad con botones táctiles de 44px. */
export default function SelectorCantidad({ value, onChange, min = 1, max = 20, label = 'Cantidad', size = 'md' }) {
  const btn = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11'
  const btnClass = `${btn} grid place-items-center rounded-full transition-transform duration-150 hover:scale-110 active:scale-90 disabled:opacity-35 disabled:hover:scale-100`

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center rounded-full border-3 border-ink bg-cream-light shadow-toon-sm"
    >
      <button type="button" className={btnClass} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Restar uno">
        <MinusIcon />
      </button>
      <output aria-live="polite" className="min-w-8 text-center text-lg font-extrabold tabular-nums">
        {value}
      </output>
      <button type="button" className={btnClass} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Sumar uno">
        <PlusIcon />
      </button>
    </div>
  )
}

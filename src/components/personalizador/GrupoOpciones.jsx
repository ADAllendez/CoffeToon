import { formatSurcharge } from '../../utils/formato.js'
import { getCategoryStyle } from '../../utils/estilosCategoria.js'

/** Grupo de opciones como fichas grandes (radios nativos accesibles). */
export default function GrupoOpciones({ group, value, onChange, color = 'butter' }) {
  const style = getCategoryStyle(color)
  const isSize = group.id === 'tamano'

  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 flex w-full flex-wrap items-baseline justify-between gap-2">
        <span className="text-sm font-extrabold uppercase tracking-wider">{group.nombre}</span>
        <span className="font-hand text-lg leading-none text-roast/70">{group.ayuda}</span>
      </legend>
      <div className={`grid gap-2 ${group.opciones.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {group.opciones.map((option, i) => {
          const checked = value === option.id
          return (
            <label key={option.id} className="relative cursor-pointer">
              <input
                type="radio"
                name={group.id}
                value={option.id}
                checked={checked}
                onChange={() => onChange(group.id, option.id)}
                className="peer sr-only"
              />
              <span
                className={[
                  'flex h-full min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl border-3 border-ink px-2 py-2 text-center text-xs font-bold leading-tight sm:text-sm',
                  'transition-[transform,box-shadow,background-color] duration-200 ease-[var(--ease-boing)]',
                  'peer-focus-visible:outline-3 peer-focus-visible:outline-dashed peer-focus-visible:outline-offset-2 peer-focus-visible:outline-coral',
                  checked
                    ? `${style.bg} ${style.text} translate-x-[3px] translate-y-[3px] shadow-none`
                    : 'bg-cream-light shadow-toon-sm hover:-translate-y-0.5',
                ].join(' ')}
              >
                {isSize && (
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="mb-0.5" style={{ width: 16 + i * 5, height: 16 + i * 5 }}>
                    <path d="M5 7h14l-1.6 12.4A2 2 0 0 1 15.4 21H8.6a2 2 0 0 1-2-1.6Z" fill="currentColor" fillOpacity=".15" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
                    <path d="M4 7h16" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                  </svg>
                )}
                <span>{option.nombre}</span>
                {option.precio_adicional > 0 && (
                  <span className="text-xs font-extrabold tabular-nums opacity-80">{formatSurcharge(option.precio_adicional)}</span>
                )}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

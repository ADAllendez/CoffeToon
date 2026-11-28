import { getIllustration } from '../../data/imagenes.js'

/**
 * Isotipo con la foto de Toony como emblema principal + logotipo en tipografía display.
 */
export function EmblemaToony({ className = '' }) {
  const src = getIllustration('toony')
  return (
    <span
      className={`relative inline-grid place-items-center overflow-hidden rounded-full border-3 border-ink bg-butter shadow-toon-sm ${className}`}
    >
      {src && (
        <img
          src={src}
          alt="Toony, logotipo de CoffeToon"
          decoding="async"
          draggable="false"
          className="illo h-[125%] w-[125%] translate-y-[4%] object-cover object-top"
        />
      )}
    </span>
  )
}

export default function Logo({ size = 'md', inverted = false, label = 'Coffe', className = '' }) {
  const sizes = {
    sm: { icon: 'h-10 w-10', text: 'text-2xl sm:text-3xl' },
    md: { icon: 'h-13 w-13', text: 'text-3xl sm:text-4xl' },
    lg: { icon: 'h-20 w-20', text: 'text-5xl sm:text-6xl' },
  }
  const s = sizes[size] ?? sizes.md

  return (
    <span className={`group inline-flex items-center gap-2.5 ${className}`}>
      <EmblemaToony
        className={`${s.icon} shrink-0 transition-transform duration-300 ease-[var(--ease-boing)] group-hover:-rotate-12 group-hover:scale-110`}
      />
      <span
        className={`toon-title ${s.text} ${inverted ? 'text-cream' : 'text-coral'} whitespace-nowrap`}
        style={{ textShadow: '0.06em 0.06em 0 var(--color-ink)' }}
      >
        {label}
        <span className="text-butter">Toon</span>
      </span>
    </span>
  )
}

import { getIllustration } from '../../data/imagenes.js'

const ANIMATIONS = {
  bounce: 'animate-toon-bounce origin-bottom',
  wiggle: 'animate-wiggle origin-bottom',
  float: 'animate-float',
  none: '',
}

/**
 * Personaje ilustrado de CaffeToon (Toony, Don Espresso, Matchi, Granito).
 * Las ilustraciones tienen fondo crema, por eso se funden con `mix-blend-multiply` (utilidad `illo`).
 */
export default function Mascota({ name, alt = '', animation = 'none', className = '', imgClassName = '', delay = 0 }) {
  const src = getIllustration(name)
  if (!src) return null

  return (
    <div className={className}>
      <img
        src={src}
        alt={alt}
        aria-hidden={alt ? undefined : true}
        loading="lazy"
        decoding="async"
        draggable="false"
        className={`illo h-full w-full object-contain ${ANIMATIONS[animation]} ${imgClassName}`}
        style={{ animationDelay: `${delay}s` }}
      />
    </div>
  )
}

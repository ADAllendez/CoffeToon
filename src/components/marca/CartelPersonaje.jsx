import { motion } from 'motion/react'
import Mascota from './Mascota.jsx'
import FlechaLapiz from './FlechaLapiz.jsx'

/**
 * Personaje animado sosteniendo un cartel tipo letrero pintado a mano
 * y una flecha dibujada a lápiz que señala hacia un elemento de la página.
 */
export default function CartelPersonaje({
  mascota = 'granito',
  animation = 'bounce',
  badge,
  titulo,
  subtitulo,
  flecha = 'curva-abajo',
  flechaPos = 'derecha',
  tono = 'blanco',
  invertir = false,
  className = '',
}) {
  const tonos = {
    blanco: 'bg-cream-light text-ink',
    naranja: 'bg-butter text-ink',
    menta: 'bg-matcha text-ink',
    beige: 'bg-cream text-ink',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 240, damping: 18 }}
      className={`relative inline-flex items-center gap-2 sm:gap-3 ${invertir ? 'flex-row-reverse' : 'flex-row'} ${className}`}
    >
      {/* Personaje animado */}
      <div className="relative shrink-0">
        <Mascota
          name={mascota}
          animation={animation}
          className="h-18 w-16 sm:h-24 sm:w-20"
        />
      </div>

      {/* Cartel / Letrero pintado a mano */}
      <div
        className={`relative max-w-64 rounded-2xl border-3 border-ink px-3.5 py-2.5 shadow-toon-sm ${tonos[tono] ?? tonos.blanco} ${
          invertir ? 'rotate-1' : '-rotate-2'
        }`}
      >
        {/* Clavos decorativos del cartel */}
        <span className="absolute left-2 top-2 h-1.5 w-1.5 rounded-full bg-roast/50" aria-hidden="true" />
        <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-roast/50" aria-hidden="true" />

        {badge && (
          <span className="mb-0.5 inline-block rounded border border-ink bg-coral px-1.5 py-px text-[10px] font-extrabold uppercase tracking-wider text-cream-light">
            {badge}
          </span>
        )}
        <p className="font-hand text-lg leading-tight text-ink sm:text-xl">{titulo}</p>
        {subtitulo && <p className="mt-0.5 text-xs font-bold leading-snug text-roast/85">{subtitulo}</p>}
      </div>

      {/* Flecha dibujada a lápiz */}
      {flecha && (
        <FlechaLapiz
          variant={flecha}
          className={`h-11 w-14 shrink-0 sm:h-14 sm:w-18 ${
            flechaPos === 'abajo' ? 'translate-y-4' : ''
          }`}
        />
      )}
    </motion.div>
  )
}

import { motion } from 'motion/react'
import Mascota from '../marca/Mascota.jsx'
import Destello from '../marca/Destello.jsx'
import RayosSol from '../marca/RayosSol.jsx'
import FlechaLapiz from '../marca/FlechaLapiz.jsx'
import BotonToon from '../interfaz/BotonToon.jsx'
import { ArrowIcon, CoffeeIcon } from '../interfaz/Iconos.jsx'

const rise = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, type: 'spring', stiffness: 200, damping: 20 },
})

export default function Portada() {
  const scrollTo = (e, id) => {
    const el = document.getElementById(id)
    if (el) {
      e.preventDefault()
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="inicio" className="relative overflow-hidden pb-6 pt-24 sm:pb-10 sm:pt-28 md:pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 md:px-8 lg:grid-cols-[1.08fr_1fr] lg:gap-8">
        {/* Columna izquierda: Texto + Cartel con flecha dibujada a lápiz */}
        <div className="relative z-10 order-2 text-center lg:order-1 lg:text-left">
          <motion.div {...rise(0.05)} className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-cream-light px-3.5 py-1 shadow-toon-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-coral" aria-hidden="true" />
            <span className="font-hand text-xl text-roast md:text-2xl">CoffeToon presenta…</span>
          </motion.div>

          <motion.h1 {...rise(0.15)} className="toon-title mt-3 text-[clamp(2.7rem,8vw,6.4rem)] text-cream-light">
            ¡Café con <span className="text-coral">mucha</span>
            <br />
            <span className="relative inline-block text-butter">
              personalidad!
              <Destello className="absolute -right-7 -top-4 h-9 w-9 sm:-right-10 sm:-top-5 sm:h-12 sm:w-12 md:-right-12 md:h-14 md:w-14" />
            </span>
          </motion.h1>

          <motion.p {...rise(0.25)} className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-roast sm:text-lg md:mt-5 md:text-xl lg:mx-0">
            Somos la cafetería que se escapó de un dibujo animado de los años 30. Cada bebida tiene su propio carácter y vos
            decidís cómo la querés: más café, otra leche, más grande o más dulce.
          </motion.p>

          {/* Anotación a lápiz con Granito señalando el botón del menú */}
          <motion.div
            {...rise(0.3)}
            className="mt-5 flex items-center justify-center gap-2 lg:justify-start"
          >
            <Mascota name="granito" animation="bounce" className="h-12 w-12 shrink-0 sm:h-14 sm:w-14" />
            <div className="-rotate-2 rounded-xl border-2 border-dashed border-ink bg-cream-light px-3 py-1 shadow-toon-sm">
              <p className="font-hand text-lg leading-none text-roast sm:text-xl">
                ¡Hacé clic abajo para armar tu café!
              </p>
            </div>
            <FlechaLapiz variant="curva-abajo" className="h-10 w-12 shrink-0 translate-y-2 text-roast" />
          </motion.div>

          <motion.div {...rise(0.35)} className="mt-3 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center md:gap-4 lg:justify-start">
            <BotonToon href="#menu" onClick={(e) => scrollTo(e, 'menu')} size="lg" icon={<CoffeeIcon />}>
              Ver nuestro menú
            </BotonToon>
            <BotonToon href="#nosotros" onClick={(e) => scrollTo(e, 'nosotros')} size="lg" variant="light" iconRight={<ArrowIcon />}>
              Conocé CoffeToon
            </BotonToon>
          </motion.div>

          <motion.p {...rise(0.45)} className="mt-4 font-hand text-xl text-roast/85">
            ★ abierto hoy de 8 a 20 hs · Palermo, CABA
          </motion.p>
        </div>

        {/* Columna derecha: Escena ilustrada con Toony, Don Espresso, Matchi, carteles y flechas a lápiz */}
        <div className="relative order-1 mx-auto aspect-square w-full max-w-[min(88vw,540px)] lg:order-2">
          <RayosSol className="absolute inset-[-10%] opacity-65" color="var(--color-butter)" />

          {/* Escenario circular en anaranjado clarito y blanco cálido */}
          <div className="absolute inset-[12%] rounded-full border-3 border-ink bg-coral shadow-toon-lg" aria-hidden="true">
            <div className="halftone absolute inset-0 rounded-full opacity-30" />
            <div className="absolute inset-[7%] rounded-full border-3 border-ink bg-cream-light" />
          </div>

          {/* Toony al centro */}
          <Mascota
            name="toony"
            alt="Toony, la mascota principal de CoffeToon"
            animation="bounce"
            className="absolute inset-x-[17%] bottom-[6%] top-[2%]"
          />

          {/* Cartel superior de Toony con flecha dibujada a lápiz */}
          <motion.div
            initial={{ scale: 0, rotate: -15 }}
            animate={{ scale: 1, rotate: -6 }}
            transition={{ delay: 0.55, type: 'spring', stiffness: 260, damping: 14 }}
            className="absolute right-[1%] top-[4%] z-10 flex flex-col items-center"
          >
            <div className="rounded-2xl border-3 border-ink bg-cream-light px-3.5 py-1.5 shadow-toon-sm sm:px-4 sm:py-2">
              <span className="block text-[10px] font-extrabold uppercase tracking-wider text-coral-dark">Toony dice:</span>
              <span className="font-hand text-lg leading-none text-ink sm:text-2xl">¡Hola, cafetero!</span>
            </div>
            <FlechaLapiz variant="curva-izquierda" className="-mt-1 h-8 w-14 -rotate-12" />
          </motion.div>

          {/* Don Espresso abajo a la izquierda con su cartel y flecha */}
          <div className="absolute -bottom-[2%] -left-[2%] z-10 flex items-end">
            <Mascota
              name="don-espresso"
              alt="Don Espresso saludando con su bombín"
              animation="wiggle"
              delay={0.4}
              className="h-28 w-24 sm:h-36 sm:w-30 md:h-40 md:w-32"
            />
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.85 }}
              className="mb-3 -ml-2 rotate-2 rounded-xl border-2 border-ink bg-butter px-2.5 py-1 shadow-toon-sm"
            >
              <p className="font-hand text-sm leading-none text-ink sm:text-base">¡Recién molido!</p>
            </motion.div>
          </div>

          {/* Matchi abajo a la derecha con su cartel */}
          <div className="absolute -bottom-[2%] -right-[2%] z-10 flex flex-row-reverse items-end">
            <Mascota
              name="matchi"
              alt="Matchi saludando"
              animation="float"
              delay={0.9}
              className="h-28 w-24 sm:h-36 sm:w-28 md:h-40 md:w-32"
            />
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.0 }}
              className="mb-4 -mr-2 -rotate-3 rounded-xl border-2 border-ink bg-cream-light px-2.5 py-1 shadow-toon-sm"
            >
              <p className="font-hand text-sm leading-none text-ink sm:text-base">¡100% a tu gusto!</p>
            </motion.div>
          </div>

          <Destello className="absolute left-[10%] top-[18%] h-8 w-8" />
          <Destello className="absolute right-[8%] top-[46%] h-6 w-6" delay={0.7} color="var(--color-cream-light)" />
        </div>
      </div>
    </section>
  )
}

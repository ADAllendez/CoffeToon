import { motion } from 'motion/react'
import Mascota from '../marca/Mascota.jsx'
import Destello from '../marca/Destello.jsx'
import RayosSol from '../marca/RayosSol.jsx'
import Marquesina from '../marca/Marquesina.jsx'
import BotonToon from '../interfaz/BotonToon.jsx'
import { ArrowIcon, CoffeeIcon } from '../interfaz/Iconos.jsx'

const FRASES_MARQUESINA = [
  'Recién servido',
  'Hecho a tu manera',
  'Desde 1932 (más o menos)',
  'Café, matcha y mucha onda',
  'Retirá o te lo llevamos',
]

const rise = (delay) => ({
  initial: { opacity: 0, y: 30 },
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
    <section id="inicio" className="relative overflow-hidden pb-14 pt-24 sm:pb-16 sm:pt-28 md:pb-20 md:pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-12 sm:px-6 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-16">
        {/* Texto */}
        <div className="relative z-10 order-2 text-center lg:order-1 lg:text-left">
          <motion.p {...rise(0.05)} className="font-hand text-2xl text-roast md:text-3xl">
            CaffeToon presenta…
          </motion.p>
          <motion.h1 {...rise(0.15)} className="toon-title mt-1 text-[clamp(2.8rem,8.5vw,6.8rem)] text-cream-light">
            ¡Café con <span className="text-coral">mucha</span>
            <br />
            <span className="relative inline-block text-butter">
              personalidad!
              <Destello className="absolute -right-7 -top-4 h-9 w-9 sm:-right-10 sm:-top-5 sm:h-12 sm:w-12 md:-right-12 md:h-14 md:w-14" />
            </span>
          </motion.h1>
          <motion.p {...rise(0.25)} className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-roast sm:text-lg md:mt-6 md:text-xl lg:mx-0">
            Somos la cafetería que se escapó de un dibujo animado de los años 30. Cada bebida tiene su propio carácter y vos
            decidís cómo la querés: más café, otra leche, más grande o más dulce.
          </motion.p>
          <motion.div {...rise(0.35)} className="mt-7 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center md:mt-8 md:gap-4 lg:justify-start">
            <BotonToon href="#menu" onClick={(e) => scrollTo(e, 'menu')} size="lg" icon={<CoffeeIcon />}>
              Ver nuestro menú
            </BotonToon>
            <BotonToon href="#nosotros" onClick={(e) => scrollTo(e, 'nosotros')} size="lg" variant="light" iconRight={<ArrowIcon />}>
              Conocé CaffeToon
            </BotonToon>
          </motion.div>
          <motion.p {...rise(0.45)} className="mt-5 font-hand text-xl text-roast/80 md:mt-6">
            ★ abierto hoy de 8 a 20 hs · La Rioja
          </motion.p>
        </div>

        {/* Escena ilustrada con Toony, Don Espresso, Matchi y Granito */}
        <div className="relative order-1 mx-auto aspect-square w-full max-w-[min(86vw,540px)] lg:order-2">
          <RayosSol className="absolute inset-[-12%] opacity-70" />
          {/* Escenario: aro coral con fondo crema (las ilustraciones se funden con multiply sobre fondos claros) */}
          <div className="absolute inset-[12%] rounded-full border-3 border-ink bg-coral shadow-toon-lg" aria-hidden="true">
            <div className="halftone absolute inset-0 rounded-full opacity-40" />
            <div className="absolute inset-[7%] rounded-full border-3 border-ink bg-cream-light" />
          </div>

          <Mascota
            name="toony"
            alt="Toony, la mascota principal de CaffeToon: un vaso de café helado sonriente"
            animation="bounce"
            className="absolute inset-x-[17%] bottom-[5%] top-[2%]"
          />

          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: -8 }}
            transition={{ delay: 0.7, type: 'spring', stiffness: 260, damping: 14 }}
            className="absolute right-[2%] top-[7%] z-10 rounded-[50%_50%_50%_10%] border-3 border-ink bg-cream-light px-3.5 py-1.5 font-hand text-lg shadow-toon-sm sm:px-4 sm:py-2 sm:text-xl md:text-2xl"
          >
            ¡Hola, cafetero!
          </motion.div>

          {/* Granito saltando de alegría arriba a la izquierda */}
          <Mascota
            name="granito"
            alt="Granito, el grano de café saltarín"
            animation="float"
            delay={0.3}
            className="absolute left-[0%] top-[4%] h-[25%] w-[25%]"
          />

          {/* Don Espresso abajo a la izquierda */}
          <Mascota
            name="don-espresso"
            alt="Don Espresso saludando con su bombín"
            animation="wiggle"
            delay={0.6}
            className="absolute -bottom-[2%] -left-[3%] h-[34%] w-[28%]"
          />

          {/* Matchi abajo a la derecha */}
          <Mascota
            name="matchi"
            alt="Matchi saludando"
            animation="float"
            delay={1.1}
            className="absolute -bottom-[2%] -right-[2%] h-[33%] w-[27%]"
          />

          <Destello className="absolute left-[22%] top-[10%] h-8 w-8" />
          <Destello className="absolute right-[8%] top-[46%] h-6 w-6" delay={0.7} color="var(--color-cream-light)" />
          <Destello className="absolute left-[14%] top-[56%] h-5 w-5" delay={1.1} />
        </div>
      </div>

      <div className="mt-4 py-4">
        <Marquesina items={FRASES_MARQUESINA} className="-rotate-1 scale-[1.02]" />
      </div>
    </section>
  )
}

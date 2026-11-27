import { motion } from 'motion/react'
import Mascota from '../marca/Mascota.jsx'
import Destello from '../marca/Destello.jsx'
import DivisorOndulado from '../marca/DivisorOndulado.jsx'

const PILARES = [
  {
    mascota: 'don-espresso',
    nombre: 'Don Espresso',
    rol: 'Maestro de tueste',
    animacion: 'wiggle',
    color: 'bg-coral',
    badge: 'Tueste de especialidad',
    frase: '“¡Un buen espresso se sirve con sombrero y bigote!”',
    texto: 'Seleccionamos granos de origen tostados cada semana para que cada taza tenga cuerpo, aroma y una crema avellana inolvidable.',
  },
  {
    mascota: 'matchi',
    nombre: 'Matchi',
    rol: 'Alquimista de matcha y leches',
    animacion: 'float',
    color: 'bg-matcha',
    badge: '100% a tu medida',
    frase: '“Batido a mano, con la leche y el dulzor que vos elijas.”',
    texto: 'Matcha ceremonial japonés, leches vegetales sedosas y combinaciones creativas para que armes tu bebida ideal en el laboratorio.',
  },
  {
    mascota: 'granito',
    nombre: 'Granito',
    rol: 'Energía pura desde 1932',
    animacion: 'bounce',
    color: 'bg-butter',
    badge: 'Recién molido',
    frase: '“¡Saltamos del molinillo directo a tu taza!”',
    texto: 'Molemos en el momento de cada pedido. Ya sea para tomar en el local o llevar en tu bandeja, sale siempre fresco y con una sonrisa.',
  },
]

export default function NuestraCafeteria() {
  return (
    <section id="nosotros" className="relative bg-cream-light">
      <DivisorOndulado fill="var(--color-cream-light)" className="bg-cream pt-6 md:pt-10" />

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 md:px-8 md:pb-24 md:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-hand text-2xl text-coral-dark md:text-3xl">Recién servido desde 1932</p>
          <h2 className="toon-title mt-3 text-4xl text-butter sm:text-5xl md:mt-4 md:text-6xl">
            Nuestra cafetería
          </h2>
          <p className="mt-5 text-base leading-relaxed text-roast sm:text-lg md:mt-6">
            En <strong>CaffeToon</strong> creemos que tomar café tiene que ser tan divertido como mirar un cartoon clásico un sábado a la mañana.
            Conocé a la pandilla que prepara, bate y sirve cada bebida de nuestra carta.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-3 lg:gap-8">
          {PILARES.map((item, i) => (
            <motion.article
              key={item.mascota}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.12, type: 'spring', stiffness: 220, damping: 20 }}
              className={`group relative flex flex-col overflow-hidden rounded-[var(--radius-blob)] border-3 border-ink bg-cream p-5 shadow-toon transition-transform duration-300 ease-[var(--ease-boing)] hover:-translate-y-1.5 hover:shadow-toon-lg sm:p-6 ${
                i % 2 === 0 ? 'md:-rotate-1' : 'md:rotate-1'
              } hover:rotate-0`}
            >
              <div className={`relative mx-auto flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[var(--radius-blob-alt)] border-3 border-ink ${item.color} p-4 shadow-toon-sm`}>
                <div className="halftone absolute inset-0 opacity-45" aria-hidden="true" />
                <div className="relative h-full w-full rounded-2xl border-2 border-ink bg-cream-light/95 p-2">
                  <Mascota
                    name={item.mascota}
                    alt={`${item.nombre} — ${item.rol}`}
                    animation={item.animacion}
                    delay={i * 0.35}
                    className="mx-auto h-full w-full"
                  />
                </div>
                <span className="absolute left-3 top-3 -rotate-3 rounded-md border-2 border-ink bg-cream-light px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider">
                  {item.badge}
                </span>
                <Destello className="absolute bottom-2 right-3 h-7 w-7" delay={i * 0.4} />
              </div>

              <div className="mt-5 flex flex-1 flex-col">
                <p className="font-hand text-xl text-coral-dark">{item.rol}</p>
                <h3 className="font-display text-2xl sm:text-3xl">{item.nombre}</h3>
                <p className="mt-2 rounded-xl border-2 border-dashed border-ink/50 bg-cream-light px-3 py-2 font-hand text-lg leading-snug text-roast">
                  {item.frase}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-roast/85 sm:text-base">
                  {item.texto}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <DivisorOndulado fill="var(--color-cream)" className="bg-cream-light" />
    </section>
  )
}

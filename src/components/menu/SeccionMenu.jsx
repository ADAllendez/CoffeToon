import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { categories, products } from '../../data/menu.js'
import TarjetaProducto from './TarjetaProducto.jsx'
import Etiqueta from '../interfaz/Etiqueta.jsx'
import CartelPersonaje from '../marca/CartelPersonaje.jsx'
import FlechaLapiz from '../marca/FlechaLapiz.jsx'

export default function SeccionMenu({ onCustomize }) {
  const [filter, setFilter] = useState('todos')
  const activeCategory = categories.find((c) => c.id === filter)
  const visible = filter === 'todos' ? products : products.filter((p) => p.categoria === filter)

  return (
    <section id="menu" className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 md:px-8 md:py-14">
      {/* Cabecera de la carta con Don Espresso y Granito sosteniendo carteles y flechas a lápiz */}
      <div className="mb-7 flex flex-col items-center justify-between gap-6 lg:mb-9 lg:flex-row lg:items-end">
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2">
            <span className="-rotate-2 rounded-lg border-2 border-ink bg-butter px-2.5 py-0.5 font-hand text-xl text-ink shadow-toon-sm">
              ¡Elegí tu protagonista!
            </span>
            <FlechaLapiz variant="curva-abajo" className="h-8 w-10 translate-y-1 text-roast" />
          </div>
          <h2 className="toon-title mt-2 text-4xl text-coral sm:text-5xl md:text-6xl">
            Nuestra carta
          </h2>
          <p className="mt-2.5 max-w-2xl text-base text-roast sm:text-lg">
            {activeCategory
              ? activeCategory.descripcion
              : 'Todas nuestras bebidas recién salidas del dibujo animado. Tocá “Personalizar” para elegir tamaño, café, leche y endulzante.'}
          </p>
        </div>

        {/* Cartel animado de Don Espresso señalando los filtros y productos */}
        <CartelPersonaje
          mascota="don-espresso"
          animation="wiggle"
          badge="Consejo del barista"
          titulo="¡Filtrá por categoría o armalo a tu medida!"
          subtitulo="Cada bebida se prepara en el momento"
          flecha="curva-abajo"
          flechaPos="abajo"
          tono="blanco"
        />
      </div>

      {/* Filtros por categoría con indicación a lápiz */}
      <div
        role="tablist"
        aria-label="Filtrar por categoría"
        className="-mx-4 mb-7 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        <Etiqueta
          as="button"
          type="button"
          role="tab"
          aria-selected={filter === 'todos'}
          active={filter === 'todos'}
          color="butter"
          onClick={() => setFilter('todos')}
        >
          Todos ({products.length})
        </Etiqueta>
        {categories.map((c) => {
          const count = products.filter((p) => p.categoria === c.id).length
          return (
            <Etiqueta
              as="button"
              type="button"
              role="tab"
              key={c.id}
              aria-selected={filter === c.id}
              active={filter === c.id}
              color={c.color}
              onClick={() => setFilter(c.id)}
            >
              {c.corto} ({count})
            </Etiqueta>
          )
        })}
      </div>

      {/* Grilla responsive de productos: 2 columnas desde móvil, 3 en tablet y 4 en desktop */}
      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <TarjetaProducto key={p.id} product={p} index={i} onCustomize={onCustomize} />
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}

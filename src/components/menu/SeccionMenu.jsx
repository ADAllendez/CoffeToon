import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { categories, products } from '../../data/menu.js'
import TarjetaProducto from './TarjetaProducto.jsx'
import Etiqueta from '../interfaz/Etiqueta.jsx'
import Mascota from '../marca/Mascota.jsx'

export default function SeccionMenu({ onCustomize }) {
  const [filter, setFilter] = useState('todos')
  const activeCategory = categories.find((c) => c.id === filter)
  const visible = filter === 'todos' ? products : products.filter((p) => p.categoria === filter)

  return (
    <section id="menu" className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:px-8 md:py-20">
      {/* Cabecera de la carta con personajes */}
      <div className="mb-8 flex flex-col items-center justify-between gap-6 md:mb-10 md:flex-row md:items-end">
        <div className="text-center md:text-left">
          <p className="font-hand text-2xl text-coral-dark md:text-3xl">Elegí tu protagonista</p>
          <h2 className="toon-title mt-1 text-4xl text-butter sm:text-5xl md:text-6xl">
            Nuestra carta
          </h2>
          <p className="mt-3 max-w-2xl text-base text-roast sm:text-lg">
            {activeCategory
              ? activeCategory.descripcion
              : 'Todas nuestras bebidas recién salidas del dibujo animado. Tocá “Personalizar pedido” para elegir tamaño, café, leche y endulzante.'}
          </p>
        </div>

        {/* Mascotas animando la cabecera del menú */}
        <div className="flex items-center gap-3 rounded-full border-3 border-ink bg-cream-light px-4 py-2 shadow-toon-sm">
          <Mascota name="granito" animation="bounce" className="h-14 w-14 shrink-0 sm:h-16 sm:w-16" />
          <div className="pr-2 text-left">
            <p className="font-hand text-lg leading-none text-coral-dark">¡Granito recomienda!</p>
            <p className="text-xs font-bold text-roast sm:text-sm">Probá el doble shot o leche vegetal</p>
          </div>
        </div>
      </div>

      {/* Filtros por categoría */}
      <div
        role="tablist"
        aria-label="Filtrar por categoría"
        className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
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

      {/* Grilla responsive de productos */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <TarjetaProducto key={p.id} product={p} index={i} onCustomize={onCustomize} />
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}

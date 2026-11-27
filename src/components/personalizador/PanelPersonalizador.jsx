import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { getProductImage } from '../../data/imagenes.js'
import { getCategoryById } from '../../data/menu.js'
import {
  calcUnitPrice,
  describeSelections,
  getDefaultSelections,
  getProductGroups,
  isGroupVisible,
  normalizeSelections,
} from '../../utils/precios.js'
import { formatPrice } from '../../utils/formato.js'
import { getCategoryStyle } from '../../utils/estilosCategoria.js'
import GrupoOpciones from './GrupoOpciones.jsx'
import ImagenProducto from '../menu/ImagenProducto.jsx'
import SelectorCantidad from '../interfaz/SelectorCantidad.jsx'
import BotonToon from '../interfaz/BotonToon.jsx'
import Mascota from '../marca/Mascota.jsx'
import { CartIcon } from '../interfaz/Iconos.jsx'

/**
 * Contenido del personalizador ("El laboratorio").
 * El precio se calcula con utils/precios.js, la misma lógica que usa el carrito y el pedido.
 */
export default function PanelPersonalizador({ product, onAdd, titleId = 'customizer-title' }) {
  const [selections, setSelections] = useState(() => getDefaultSelections(product))
  const [quantity, setQuantity] = useState(1)

  const category = getCategoryById(product.categoria)
  const style = getCategoryStyle(category?.color)
  const groups = getProductGroups(product)

  const unitPrice = useMemo(() => calcUnitPrice(product, selections), [product, selections])
  const summary = useMemo(() => describeSelections(product, selections), [product, selections])
  const total = unitPrice * quantity

  const handleChange = (groupId, optionId) => {
    setSelections((prev) => normalizeSelections(product, { ...getDefaultSelections(product), ...prev, [groupId]: optionId }))
  }

  return (
    <div className="flex max-h-full flex-col">
      {/* Cabecera */}
      <header className={`relative flex items-center gap-3.5 border-b-3 border-ink p-4 sm:gap-4 md:p-5 ${style.soft}`}>
        <div className="h-18 w-18 shrink-0 overflow-hidden rounded-[46%_54%_42%_58%/55%_45%_55%_45%] border-3 border-ink bg-cream shadow-toon-sm sm:h-20 sm:w-20 md:h-24 md:w-24">
          <ImagenProducto src={getProductImage(product.id)} alt={product.nombre} className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-hand text-lg leading-none text-roast/80">{category?.nombre}</p>
          <h2 id={titleId} className="font-display text-2xl leading-tight sm:text-3xl">
            {product.nombre}
          </h2>
          <p className="text-xs leading-snug text-roast/85 sm:text-sm">{product.descripcion}</p>
        </div>
        <Mascota name="matchi" animation="float" className="hidden h-20 w-16 shrink-0 sm:block" />
      </header>

      {/* Opciones */}
      <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain p-4 md:p-5">
        <AnimatePresence initial={false}>
          {groups.map((group) =>
            isGroupVisible(group, selections) ? (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
              >
                <GrupoOpciones group={group} value={selections[group.id]} onChange={handleChange} color={category?.color} />
              </motion.div>
            ) : null,
          )}
        </AnimatePresence>

        {/* Resumen */}
        <section aria-label="Resumen de tu bebida" className="rounded-2xl border-3 border-dashed border-ink bg-cream p-4">
          <p className="mb-2 font-hand text-xl leading-none">Tu {product.nombre} queda así:</p>
          <ul className="flex flex-wrap gap-1.5">
            {summary.map((item) => (
              <li key={item.grupoId} className="rounded-full border-2 border-ink bg-cream-light px-2.5 py-0.5 text-xs font-bold">
                {item.opcion_seleccionada}
                {item.precio_adicional > 0 && <span className="text-coral-dark"> +{formatPrice(item.precio_adicional)}</span>}
              </li>
            ))}
          </ul>
          <dl className="mt-3 flex justify-between text-sm">
            <dt>Precio por unidad</dt>
            <dd className="font-extrabold tabular-nums">{formatPrice(unitPrice)}</dd>
          </dl>
        </section>
      </div>

      {/* Acciones */}
      <footer className="flex flex-wrap items-center gap-3 border-t-3 border-ink bg-cream-light p-4 md:p-5">
        <SelectorCantidad value={quantity} onChange={setQuantity} />
        <BotonToon
          size="lg"
          fullWidth
          className="flex-1 !px-4"
          icon={<CartIcon className="h-5 w-5" />}
          onClick={() => onAdd?.({ product, selections, quantity, unitPrice })}
        >
          <span className="hidden sm:inline">Agregar al carrito · </span>
          <span className="sm:hidden">Agregar · </span>
          <motion.span key={total} initial={{ scale: 1.3 }} animate={{ scale: 1 }} className="inline-block tabular-nums">
            {formatPrice(total)}
          </motion.span>
        </BotonToon>
      </footer>
    </div>
  )
}

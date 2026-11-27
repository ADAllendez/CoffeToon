import { motion } from 'motion/react'
import { getProductImage } from '../../data/imagenes.js'
import { describeSelections } from '../../utils/precios.js'
import { formatPrice } from '../../utils/formato.js'
import ImagenProducto from '../menu/ImagenProducto.jsx'
import SelectorCantidad from '../interfaz/SelectorCantidad.jsx'
import { TrashIcon } from '../interfaz/Iconos.jsx'

/** Línea del carrito: foto, personalizaciones, cantidad, precio y eliminar. */
export default function ItemCarrito({ line, product, onQuantityChange, onRemove }) {
  const details = describeSelections(product, line.selections)
  const highlighted = details.filter((d) => !d.esPorDefecto || d.grupoId === 'tamano')

  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0 }}
      className="flex gap-3 rounded-[var(--radius-blob-alt)] border-3 border-ink bg-cream-light p-3 shadow-toon-sm"
    >
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-3 border-ink bg-cream">
        <ImagenProducto src={getProductImage(product.id)} alt={product.nombre} className="h-full w-full object-cover" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg leading-tight">{product.nombre}</h3>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Eliminar ${product.nombre} del carrito`}
            className="-mr-1 -mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full text-roast/70 transition hover:rotate-12 hover:bg-coral/20 hover:text-coral-dark"
          >
            <TrashIcon />
          </button>
        </div>

        <ul className="flex flex-wrap gap-1" aria-label="Personalización">
          {highlighted.map((d) => (
            <li key={d.grupoId} className="rounded-full border-2 border-ink/80 bg-cream px-2 py-px text-[11px] font-bold">
              {d.opcion_seleccionada}
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between gap-2">
          <SelectorCantidad size="sm" value={line.quantity} onChange={onQuantityChange} label={`Cantidad de ${product.nombre}`} />
          <div className="text-right leading-tight">
            <p className="text-lg font-extrabold tabular-nums">{formatPrice(line.unitPrice * line.quantity)}</p>
            {line.quantity > 1 && <p className="text-xs text-roast/70 tabular-nums">{formatPrice(line.unitPrice)} c/u</p>}
          </div>
        </div>
      </div>
    </motion.li>
  )
}

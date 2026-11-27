import { motion } from 'motion/react'
import { getProductImage } from '../../data/imagenes.js'
import { getCategoryById } from '../../data/menu.js'
import { getCategoryStyle } from '../../utils/estilosCategoria.js'
import { formatPrice } from '../../utils/formato.js'
import ImagenProducto from './ImagenProducto.jsx'
import BotonToon from '../interfaz/BotonToon.jsx'
import { SparkIcon } from '../interfaz/Iconos.jsx'
import Destello from '../marca/Destello.jsx'

/** Rotaciones leves alternadas para que la grilla se sienta "dibujada a mano". */
const TILTS = ['md:-rotate-[0.6deg]', 'md:rotate-[0.8deg]', 'md:-rotate-[0.3deg]', 'md:rotate-[0.4deg]']

export default function TarjetaProducto({ product, index = 0, onCustomize }) {
  const category = getCategoryById(product.categoria)
  const style = getCategoryStyle(category?.color)
  const unavailable = !product.disponible

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`group relative flex flex-col overflow-hidden rounded-[var(--radius-blob)] border-3 border-ink bg-cream-light shadow-toon transition-[transform,box-shadow] duration-300 ease-[var(--ease-boing)] hover:rotate-0 hover:-translate-y-1.5 hover:shadow-toon-lg ${TILTS[index % TILTS.length]}`}
    >
      {/* Escenario de la foto */}
      <div className={`relative aspect-[5/4] overflow-hidden border-b-3 border-ink ${style.bg}`}>
        <div className="halftone absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="absolute inset-[9%] overflow-hidden rounded-[48%_52%_44%_56%/56%_46%_54%_44%] border-3 border-ink bg-cream shadow-toon-sm transition-transform duration-500 ease-[var(--ease-boing)] group-hover:-rotate-2 group-hover:scale-[1.04]">
          <ImagenProducto
            src={getProductImage(product.id)}
            alt={`${product.nombre} servido en CaffeToon`}
            className={`h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-boing)] group-hover:scale-110 ${unavailable ? 'grayscale' : ''}`}
          />
        </div>

        <span className="absolute left-3 top-3 -rotate-3 rounded-md border-2 border-ink bg-cream-light px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider">
          {category?.corto}
        </span>

        {product.nota && !unavailable && (
          <span className="absolute right-3 top-2 rotate-6 font-hand text-xl text-ink drop-shadow-[2px_2px_0_var(--color-cream-light)] md:text-2xl">
            {product.nota}
          </span>
        )}

        <Destello className="absolute bottom-3 right-4 h-7 w-7 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <Destello className="absolute left-5 top-1/2 h-4 w-4 opacity-0 transition-opacity delay-100 duration-300 group-hover:opacity-100" delay={0.4} />

        {unavailable && (
          <span className="absolute inset-0 grid place-items-center">
            <span className="-rotate-12 rounded-lg border-4 border-coral-dark bg-cream-light/90 px-4 py-1 font-display text-2xl text-coral-dark">
              ¡Agotado!
            </span>
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl leading-tight">{product.nombre}</h3>
          <span className="relative mt-0.5 shrink-0 rotate-2 rounded-md border-2 border-dashed border-ink bg-butter px-2.5 py-1 text-base font-extrabold tabular-nums">
            {formatPrice(product.precio)}
          </span>
        </div>
        <p className="flex-1 text-[0.95rem] leading-snug text-roast/85">{product.descripcion}</p>
        <BotonToon
          variant={unavailable ? 'light' : 'primary'}
          size="sm"
          fullWidth
          icon={<SparkIcon className="h-4 w-4" />}
          disabled={unavailable}
          onClick={() => onCustomize?.(product)}
          aria-label={`Personalizar pedido de ${product.nombre}`}
        >
          {unavailable ? 'Vuelve pronto' : 'Personalizar pedido'}
        </BotonToon>
      </div>
    </motion.article>
  )
}

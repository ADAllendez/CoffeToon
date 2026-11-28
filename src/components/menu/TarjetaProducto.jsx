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
      className={`group relative flex flex-col overflow-hidden rounded-[22px] border-2 border-ink bg-cream-light shadow-toon-sm transition-[transform,box-shadow] duration-300 ease-[var(--ease-boing)] hover:rotate-0 hover:-translate-y-1.5 hover:shadow-toon-lg sm:rounded-[var(--radius-blob)] sm:border-3 sm:shadow-toon ${TILTS[index % TILTS.length]}`}
    >
      {/* Escenario de la foto */}
      <div className={`relative aspect-[4/3] overflow-hidden border-b-2 border-ink sm:aspect-[5/4] sm:border-b-3 ${style.bg}`}>
        <div className="halftone absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="absolute inset-[8%] overflow-hidden rounded-[48%_52%_44%_56%/56%_46%_54%_44%] border-2 border-ink bg-cream shadow-toon-sm transition-transform duration-500 ease-[var(--ease-boing)] group-hover:-rotate-2 group-hover:scale-[1.04] sm:inset-[9%] sm:border-3">
          <ImagenProducto
            src={getProductImage(product.id)}
            alt={`${product.nombre} servido en CoffeToon`}
            className={`h-full w-full object-contain p-1 transition-transform duration-700 ease-[var(--ease-boing)] group-hover:scale-110 ${unavailable ? 'grayscale' : ''}`}
          />
        </div>

        <span className="absolute left-2 top-2 -rotate-3 rounded border-2 border-ink bg-cream-light px-1.5 py-px text-[9px] font-extrabold uppercase tracking-wider sm:left-3 sm:top-3 sm:rounded-md sm:px-2 sm:py-0.5 sm:text-[11px]">
          {category?.corto}
        </span>

        {product.nota && !unavailable && (
          <span className="absolute right-2 top-1.5 rotate-6 font-hand text-sm text-ink drop-shadow-[1.5px_1.5px_0_var(--color-cream-light)] sm:right-3 sm:top-2 sm:text-xl md:text-2xl">
            {product.nota}
          </span>
        )}

        <Destello className="absolute bottom-2 right-2.5 h-5 w-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:bottom-3 sm:right-4 sm:h-7 sm:w-7" />
        <Destello className="absolute left-3 top-1/2 h-3.5 w-3.5 opacity-0 transition-opacity delay-100 duration-300 group-hover:opacity-100 sm:left-5 sm:h-4 sm:w-4" delay={0.4} />

        {unavailable && (
          <span className="absolute inset-0 grid place-items-center">
            <span className="-rotate-12 rounded-lg border-3 border-coral-dark bg-cream-light/90 px-2.5 py-0.5 font-display text-lg text-coral-dark sm:border-4 sm:px-4 sm:py-1 sm:text-2xl">
              ¡Agotado!
            </span>
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1.5 p-2.5 sm:gap-3 sm:p-4 md:p-5">
        <div className="flex flex-wrap items-start justify-between gap-1 sm:flex-nowrap sm:gap-2">
          <h3 className="font-display text-base leading-tight sm:text-xl md:text-2xl">{product.nombre}</h3>
          <span className="relative shrink-0 rotate-2 rounded border-2 border-dashed border-ink bg-butter px-1.5 py-0.5 text-xs font-extrabold tabular-nums sm:mt-0.5 sm:rounded-md sm:px-2.5 sm:py-1 sm:text-base">
            {formatPrice(product.precio)}
          </span>
        </div>
        <p className="flex-1 text-xs leading-snug text-roast/85 sm:text-[0.95rem]">
          {product.descripcion}
        </p>
        <BotonToon
          variant={unavailable ? 'light' : 'primary'}
          size="sm"
          fullWidth
          icon={<SparkIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />}
          disabled={unavailable}
          onClick={() => onCustomize?.(product)}
          aria-label={`Personalizar pedido de ${product.nombre}`}
          className="!min-h-8 !px-2 !py-1.5 !text-[11px] sm:!min-h-10 sm:!px-4 sm:!text-sm"
        >
          {unavailable ? (
            'Vuelve pronto'
          ) : (
            <>
              <span className="sm:hidden">Personalizar</span>
              <span className="hidden sm:inline">Personalizar pedido</span>
            </>
          )}
        </BotonToon>
      </div>
    </motion.article>
  )
}

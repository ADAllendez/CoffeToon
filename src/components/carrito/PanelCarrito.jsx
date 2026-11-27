import { AnimatePresence } from 'motion/react'
import { getProductById } from '../../data/menu.js'
import { site } from '../../data/sitio.js'
import { calcTotals } from '../../utils/precios.js'
import { formatPrice } from '../../utils/formato.js'
import ItemCarrito from './ItemCarrito.jsx'
import Mascota from '../marca/Mascota.jsx'
import BotonToon from '../interfaz/BotonToon.jsx'
import { ArrowIcon, CloseIcon } from '../interfaz/Iconos.jsx'

/**
 * Contenido de "La bandeja" (carrito).
 */
export default function PanelCarrito({ lines, onQuantityChange, onRemove, onClose, onCheckout, onBrowse }) {
  const { subtotal } = calcTotals(lines)
  const count = lines.reduce((n, l) => n + l.quantity, 0)

  return (
    <div className="flex h-full flex-col bg-cream">
      <header className="flex items-center justify-between border-b-3 border-ink bg-butter px-5 py-4">
        <div>
          <h2 className="font-display text-3xl leading-none">La bandeja</h2>
          <p className="font-hand text-lg leading-none">
            {count === 0 ? 'todavía vacía' : `${count} ${count === 1 ? 'bebida' : 'bebidas'} esperando`}
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="grid h-11 w-11 place-items-center rounded-full border-3 border-ink bg-cream-light shadow-toon-sm transition hover:rotate-90"
          >
            <CloseIcon />
          </button>
        )}
      </header>

      {lines.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
          <Mascota name="don-espresso" animation="wiggle" className="h-44 w-36 grayscale-[30%]" />
          <p className="font-display text-2xl">¡Tu bandeja está vacía!</p>
          <p className="max-w-60 text-sm text-roast/80">Don Espresso se aburre. Elegí una bebida de la carta y dale un poco de acción.</p>
          {onBrowse && (
            <BotonToon variant="secondary" size="sm" onClick={onBrowse}>
              Ver el menú
            </BotonToon>
          )}
        </div>
      ) : (
        <>
          <ul className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4">
            <AnimatePresence initial={false}>
              {lines.map((line) => {
                const product = getProductById(line.productId)
                if (!product) return null
                return (
                  <ItemCarrito
                    key={line.lineId}
                    line={line}
                    product={product}
                    onQuantityChange={(q) => onQuantityChange?.(line.lineId, q)}
                    onRemove={() => onRemove?.(line.lineId)}
                  />
                )
              })}
            </AnimatePresence>
          </ul>

          <footer className="space-y-3 border-t-3 border-ink bg-cream-light p-5">
            <dl className="space-y-1 text-sm">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-bold tabular-nums">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-roast/80">
                <dt>Envío</dt>
                <dd>{`${formatPrice(site.shippingCost)} (solo con envío)`}</dd>
              </div>
              <div className="flex items-baseline justify-between border-t-2 border-dashed border-ink pt-2">
                <dt className="font-display text-xl">Total</dt>
                <dd className="font-display text-2xl tabular-nums">{formatPrice(subtotal)}</dd>
              </div>
            </dl>
            <BotonToon fullWidth size="lg" iconRight={<ArrowIcon />} onClick={onCheckout}>
              Finalizar pedido
            </BotonToon>
          </footer>
        </>
      )}
    </div>
  )
}

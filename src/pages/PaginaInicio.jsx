import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import BarraNavegacion from '../components/estructura/BarraNavegacion.jsx'
import PiePagina from '../components/estructura/PiePagina.jsx'
import Portada from '../components/inicio/Portada.jsx'
import NuestraCafeteria from '../components/inicio/NuestraCafeteria.jsx'
import SeccionMenu from '../components/menu/SeccionMenu.jsx'
import PanelPersonalizador from '../components/personalizador/PanelPersonalizador.jsx'
import PanelCarrito from '../components/carrito/PanelCarrito.jsx'
import RedesSociales from '../components/redes/RedesSociales.jsx'
import CartelPersonaje from '../components/marca/CartelPersonaje.jsx'
import FlechaLapiz from '../components/marca/FlechaLapiz.jsx'
import { CartIcon } from '../components/interfaz/Iconos.jsx'
import { getProductById } from '../data/menu.js'
import { buildLineId, calcUnitPrice, normalizeSelections } from '../utils/precios.js'

const makeLine = (productId, selections, quantity) => {
  const product = getProductById(productId)
  const normalized = normalizeSelections(product, selections)
  return {
    lineId: buildLineId(productId, normalized),
    productId,
    selections: normalized,
    quantity,
    unitPrice: calcUnitPrice(product, normalized),
  }
}

const LINEAS_INICIALES = [
  makeLine('latte', { tamano: 'mediano', cafe: 'doble', lecheTipo: 'vegetal' }, 1),
  makeLine('cookies-latte', {}, 1),
]

export default function PaginaInicio() {
  const [productoActivo, setProductoActivo] = useState(() => getProductById('latte'))
  const [lines, setLines] = useState(LINEAS_INICIALES)
  const [toast, setToast] = useState(null)

  const cartCount = lines.reduce((n, l) => n + l.quantity, 0)

  const showToast = (msg) => {
    setToast(msg)
    window.clearTimeout(showToast.t)
    showToast.t = window.setTimeout(() => setToast(null), 2400)
  }

  const handleAdd = ({ product, selections, quantity, unitPrice }) => {
    const lineId = buildLineId(product.id, selections)
    setLines((prev) => {
      const existing = prev.find((l) => l.lineId === lineId)
      if (existing) {
        return prev.map((l) => (l.lineId === lineId ? { ...l, quantity: Math.min(20, l.quantity + quantity) } : l))
      }
      return [...prev, { lineId, productId: product.id, selections, quantity, unitPrice }]
    })
    showToast(`¡Slurp! ${product.nombre} agregado a la bandeja`)
  }

  const handleCustomize = (prod) => {
    setProductoActivo(prod)
    document.getElementById('personalizador')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-dvh overflow-x-hidden">
      <BarraNavegacion
        cartCount={cartCount}
        onCartClick={() => document.getElementById('carrito')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
      />

      <main>
        {/* 1. Portada principal con Toony, Don Espresso, Matchi, Granito, carteles y flechas a lápiz */}
        <Portada />

        {/* 2. Nuestra cafetería (subida y sin líneas onduladas ni marquesina de scroll) */}
        <NuestraCafeteria />

        {/* 3. Carta / Menú con las 19 bebidas ilustradas en cuadrícula responsive */}
        <SeccionMenu onCustomize={handleCustomize} />

        {/* 4. El laboratorio (Personalizador) + La bandeja (Carrito) con Matchi y Granito guiando */}
        <section
          aria-label="Personalizador y bandeja de pedido"
          className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:px-8 md:py-14 lg:grid-cols-[1.2fr_1fr] lg:gap-10"
        >
          <div id="personalizador" className="scroll-mt-24">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5">
                  <span className="-rotate-2 rounded-lg border-2 border-ink bg-butter px-2 py-0.5 font-hand text-lg text-ink shadow-toon-sm">
                    Paso 1 · El laboratorio
                  </span>
                  <FlechaLapiz variant="curva-abajo" className="h-7 w-9 translate-y-1 text-roast" />
                </div>
                <h2 className="toon-title mt-1 text-4xl text-coral sm:text-5xl">Personalizador</h2>
              </div>

              <CartelPersonaje
                mascota="matchi"
                animation="float"
                titulo="¡Elegí tamaño, leche y dulzor!"
                flecha="curva-abajo"
                tono="blanco"
              />
            </div>

            <div className="relative overflow-hidden rounded-[28px] border-3 border-ink bg-cream-light shadow-toon-lg">
              <PanelPersonalizador key={productoActivo.id} product={productoActivo} onAdd={handleAdd} />
            </div>
          </div>

          <div id="carrito" className="scroll-mt-24 lg:flex lg:h-full lg:flex-col">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5">
                  <span className="rotate-1 rounded-lg border-2 border-ink bg-butter px-2 py-0.5 font-hand text-lg text-ink shadow-toon-sm">
                    Paso 2 · Tu pedido
                  </span>
                  <FlechaLapiz variant="curva-abajo" className="h-7 w-9 translate-y-1 text-roast" />
                </div>
                <h2 className="toon-title mt-1 text-4xl text-coral sm:text-5xl">La bandeja</h2>
              </div>

              <CartelPersonaje
                mascota="granito"
                animation="bounce"
                titulo="¡Revisá tu bandeja y confirmá!"
                flecha="curva-abajo"
                tono="naranja"
              />
            </div>

            <div className="h-[680px] overflow-hidden rounded-[28px] border-3 border-ink shadow-toon-lg sm:h-[760px] lg:min-h-0 lg:flex-1 lg:self-stretch lg:h-auto">
              <PanelCarrito
                lines={lines}
                onQuantityChange={(id, q) => setLines((prev) => prev.map((l) => (l.lineId === id ? { ...l, quantity: q } : l)))}
                onRemove={(id) => setLines((prev) => prev.filter((l) => l.lineId !== id))}
                onCheckout={() => showToast('¡Pedido enviado a la barra de CoffeToon! ☕✨')}
                onBrowse={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              />
            </div>
          </div>
        </section>

        {/* 5. Redes sociales: Instagram ficticio @CoffeToon */}
        <RedesSociales />
      </main>

      {/* 6. Contacto y horarios */}
      <PiePagina />

      {/* Notificación flotante */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ y: 80, opacity: 0, rotate: -4 }}
            animate={{ y: 0, opacity: 1, rotate: -1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-5 left-1/2 z-[60] flex max-w-[92vw] -translate-x-1/2 items-center gap-3 rounded-full border-3 border-ink bg-coral px-5 py-3 text-sm font-bold text-cream-light shadow-toon sm:text-base"
          >
            <CartIcon className="h-5 w-5 shrink-0" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

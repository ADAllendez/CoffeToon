import { site } from '../../data/sitio.js'
import Logo from '../marca/Logo.jsx'
import Mascota from '../marca/Mascota.jsx'
import RayosSol from '../marca/RayosSol.jsx'
import BotonToon from '../interfaz/BotonToon.jsx'
import { ClockIcon, InstagramIcon, MapPinIcon } from '../interfaz/Iconos.jsx'

export default function PiePagina() {
  return (
    <footer id="contacto" className="relative overflow-hidden bg-ink pb-14 pt-12 text-cream md:pt-16">
      <RayosSol className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] opacity-15" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr] lg:items-start">
          {/* Columna 1: Marca + Mascotas */}
          <div className="space-y-4">
            <Logo size="md" inverted label="Coffe" />
            <p className="max-w-md text-sm leading-relaxed text-cream/85 sm:text-base">
              {site.description}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2">
                <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-ink bg-cream p-1">
                  <Mascota name="toony" animation="bounce" className="h-full w-full" />
                </div>
                <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-ink bg-cream p-1">
                  <Mascota name="don-espresso" animation="wiggle" className="h-full w-full" />
                </div>
                <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-ink bg-cream p-1">
                  <Mascota name="matchi" animation="float" className="h-full w-full" />
                </div>
                <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-ink bg-cream p-1">
                  <Mascota name="granito" animation="bounce" className="h-full w-full" />
                </div>
              </div>
              <span className="font-hand text-xl text-butter">¡Te esperamos en la barra!</span>
            </div>
          </div>

          {/* Columna 2: Dirección y contacto */}
          <div className="rounded-[var(--radius-blob)] border-3 border-cream/25 bg-roast/60 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-butter">
              <MapPinIcon className="h-5 w-5" />
              <h3 className="font-display text-2xl">Dónde estamos</h3>
            </div>
            <p className="mt-2 text-base font-bold text-cream-light">{site.address}</p>
            <p className="mt-1 text-sm text-cream/80">Tel / WhatsApp: {site.phone}</p>
            <p className="text-sm text-cream/80">Email: {site.email}</p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <BotonToon
                href="#redes"
                variant="secondary"
                size="sm"
                icon={<InstagramIcon className="h-4 w-4" />}
              >
                @CoffeToon
              </BotonToon>
              <BotonToon
                href="#menu"
                variant="primary"
                size="sm"
              >
                Pedir ahora
              </BotonToon>
            </div>
          </div>

          {/* Columna 3: Horarios */}
          <div className="rounded-[var(--radius-blob-alt)] border-3 border-cream/25 bg-roast/60 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-butter">
              <ClockIcon className="h-5 w-5" />
              <h3 className="font-display text-2xl">Horarios</h3>
            </div>
            <dl className="mt-3 space-y-2 text-sm sm:text-base">
              {site.hours.map((h) => (
                <div key={h.days} className="flex items-baseline justify-between gap-2 border-b border-dashed border-cream/20 pb-1.5">
                  <dt className="font-bold text-cream-light">{h.days}</dt>
                  <dd className="font-hand text-xl text-butter">{h.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 font-hand text-lg text-cream/80">
              ★ Retiro en local ({site.prepTime.retiro} min) o envío a domicilio ({site.prepTime.envio} min)
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-cream/20 pt-6 text-center text-xs text-cream/70 sm:flex-row">
          <p>© {new Date().getFullYear()} CoffeToon · Recién servido desde 1932.</p>
          <p className="font-hand text-lg text-butter">Hecho con café, tinta gruesa y mucha onda ✦</p>
        </div>
      </div>
    </footer>
  )
}

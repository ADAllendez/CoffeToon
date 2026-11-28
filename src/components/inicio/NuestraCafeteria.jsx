import { useState } from 'react'
import { motion } from 'motion/react'
import { getIllustration } from '../../data/imagenes.js'
import Mascota from '../marca/Mascota.jsx'
import Destello from '../marca/Destello.jsx'
import RayosSol from '../marca/RayosSol.jsx'

const PERSONAJES_ESCENA = [
  {
    id: 'don-espresso',
    mascota: 'don-espresso',
    nombre: 'Don Espresso',
    rol: 'Maestro de tueste',
    animacion: 'wiggle',
    varianteGlobo: 'ovalo',
    fill: 'var(--color-cream-light)',
    frase: '¡Café de especialidad recién tostado!',
  },
  {
    id: 'granito',
    mascota: 'granito',
    nombre: 'Granito',
    rol: 'Recién molido',
    animacion: 'bounce',
    varianteGlobo: 'explosion',
    fill: 'var(--color-butter)',
    frase: '¡Molido en el acto para tu taza!',
  },
  {
    id: 'matchi',
    mascota: 'matchi',
    nombre: 'Matchi',
    rol: 'Matcha y leches',
    animacion: 'float',
    varianteGlobo: 'nube',
    fill: 'var(--color-cream-light)',
    frase: '¡Matcha batido a mano y a tu gusto!',
  },
]

/**
 * Ornamento de esquina vintage para la marquesina superior de "Nuestra cafetería".
 */
function EsquinaOrnamento({ className = '' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={`h-6 w-6 text-[#8c6747] sm:h-7 sm:w-7 ${className}`}>
      <path
        d="M3 25 V9 A6 6 0 0 1 9 3 H25 M8 20 V11 A3 3 0 0 1 11 8 H20"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="13" cy="13" r="2" fill="currentColor" />
    </svg>
  )
}

/**
 * Pizarrón de madera en la vereda con "CoffeToon" escrito con tiza y dibujitos de granos, tacita y espirales.
 */
function PizarronTiza({ className = '' }) {
  return (
    <div className={`select-none ${className}`}>
      <svg viewBox="0 0 320 210" fill="none" role="img" aria-label="Pizarrón con CoffeToon escrito en tiza" className="h-auto w-full drop-shadow-[5px_5px_0_var(--color-ink)]">
        {/* Patas traseras de soporte */}
        <path d="M52 170 L38 202 M268 170 L282 202" stroke="#4a3020" strokeWidth="10" strokeLinecap="round" />

        {/* Marco exterior de madera del caballete */}
        <path
          d="M28 16 H292 L304 176 H286 L282 198 H266 L262 176 H58 L54 198 H38 L34 176 H16 Z"
          fill="#8c5a3c"
          stroke="var(--color-ink)"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Bisel interior de madera */}
        <path
          d="M36 24 H284 L293 164 H27 Z"
          fill="#6e452c"
          stroke="var(--color-ink)"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Superficie de pizarra negra/gris pizarra */}
        <path
          d="M44 32 H276 L284 156 H36 Z"
          fill="#2b2d2f"
          stroke="#1d1e20"
          strokeWidth="2"
        />

        {/* Textura suave de polvo de tiza */}
        <ellipse cx="160" cy="95" rx="105" ry="45" fill="#ffffff" fillOpacity="0.05" />

        {/* Dibujitos en tiza de colores alrededor */}
        {/* Grano de café arriba izquierda */}
        <g transform="translate(58, 44) rotate(-20)" stroke="#e09f67" strokeWidth="2" fill="none">
          <ellipse cx="10" cy="7" rx="9" ry="6" />
          <path d="M3 7 Q10 4 17 7" />
        </g>
        {/* Espiral celeste arriba centro-izquierda */}
        <path
          d="M115 48 C119 44 125 48 121 53 C116 58 108 52 113 44"
          stroke="#8fd3e8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Grano de café arriba derecha */}
        <g transform="translate(238, 40) rotate(18)" stroke="#e09f67" strokeWidth="2" fill="none">
          <ellipse cx="10" cy="7" rx="9" ry="6" />
          <path d="M3 7 Q10 4 17 7" />
        </g>
        {/* Corazoncito / destello tiza amarilla */}
        <circle cx="204" cy="48" r="2.2" fill="#f5d76e" />
        <circle cx="88" cy="62" r="1.8" fill="#f5d76e" />
        <circle cx="262" cy="88" r="2" fill="#8fd3e8" />
        <circle cx="54" cy="118" r="2" fill="#e09f67" />

        {/* Texto principal "CoffeToon" escrito con tiza blanca */}
        <text
          x="160"
          y="112"
          textAnchor="middle"
          fill="#f7f4eb"
          style={{
            fontFamily: 'var(--font-hand)',
            fontSize: '56px',
            letterSpacing: '0.02em',
            filter: 'drop-shadow(1px 1px 0px rgba(255,255,255,0.25))',
          }}
        >
          CoffeToon
        </text>

        {/* Subrayado y garabatos de tiza abajo */}
        <path
          d="M74 134 C90 128 104 140 118 133"
          stroke="#f5d76e"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="3 2"
        />
        {/* Grano de café abajo centro */}
        <g transform="translate(148, 128) rotate(-10)" stroke="#e09f67" strokeWidth="2" fill="none">
          <ellipse cx="9" cy="6" rx="8" ry="5" />
          <path d="M3 6 Q9 3 15 6" />
        </g>
        {/* Espiral verde menta abajo derecha */}
        <path
          d="M202 135 C206 131 212 135 208 140 C203 145 196 139 200 132"
          stroke="#98d4bb"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Tacita de café dibujada con tiza abajo a la derecha */}
        <g transform="translate(238, 118)" stroke="#f7f4eb" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.85">
          <path d="M6 12 H24 L22 24 C21 27 9 27 8 24 Z" />
          <path d="M24 14 C29 14 29 21 23 21" />
          <path d="M3 26 H27" />
          <path d="M12 7 Q14 4 12 1 M18 7 Q20 4 18 1" stroke="#f5d76e" />
        </g>
      </svg>
    </div>
  )
}

/**
 * Globos de diálogo SVG que salen directamente de cada personaje:
 * - 'explosion' (Granito): la punta derecha sale directo de la boca/mano de Granito.
 * - 'ovalo' (Don Espresso): la cola inferior izquierda baja directo hacia la cabeza de Don Espresso.
 * - 'nube' (Matchi): la cola inferior derecha baja directo hacia la cabeza de Matchi.
 */
function GloboComicSVG({ variante = 'ovalo', fill = 'var(--color-cream-light)', nombre, rol, frase, invertido = false, className = '' }) {
  return (
    <div className={`relative select-none ${className}`}>
      {/* 1. GLOBO OVALADO CLÁSICO (Don Espresso — más amplio para que la pastilla y el texto tengan buen margen interno) */}
      {variante === 'ovalo' && (
        <div className="relative aspect-[340/220] w-full">
          <svg viewBox="0 0 340 220" fill="none" aria-hidden="true" className={`h-full w-full overflow-visible ${invertido ? '-scale-x-100' : ''}`}>
            {/* Sombra negra desplazada */}
            <path
              d="M 176 12 C 282 12 328 50 328 102 C 328 154 282 190 176 190 C 122 190 80 178 56 156 C 36 172 16 184 2 190 C 16 174 28 156 36 134 C 26 124 22 114 22 102 C 22 50 76 12 176 12 Z"
              transform="translate(5, 6)"
              fill="var(--color-ink)"
            />
            {/* Cuerpo del globo + cola lateral izquierda-abajo que sale directo de Don Espresso */}
            <path
              d="M 176 12 C 282 12 328 50 328 102 C 328 154 282 190 176 190 C 122 190 80 178 56 156 C 36 172 16 184 2 190 C 16 174 28 156 36 134 C 26 124 22 114 22 102 C 22 50 76 12 176 12 Z"
              fill={fill}
              stroke="var(--color-ink)"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Líneas curvas de expresión arriba */}
            <path d="M 34 30 Q 48 12 72 8" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" />
            <path d="M 284 8 Q 308 14 320 32" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" />
          </svg>

          <div className="absolute inset-x-[16%] top-[20%] bottom-[22%] flex flex-col items-center justify-center text-center">
            <span className="whitespace-nowrap rounded-full border-2 border-ink bg-coral px-1.5 py-px text-[7px] font-extrabold uppercase tracking-normal text-cream-light">
              {nombre} · {rol}
            </span>
            <p className="mt-1 font-display text-[11px] leading-snug text-ink sm:text-xs">
              {frase}
            </p>
          </div>
        </div>
      )}

      {/* 2. GLOBO ESTRELLADO DE CÓMIC (Granito — centro más amplio para que la pastilla no toque los picos) */}
      {variante === 'explosion' && (
        <div className="relative aspect-[350/225] w-full">
          <svg viewBox="0 0 350 225" fill="none" aria-hidden="true" className={`h-full w-full overflow-visible ${invertido ? '-scale-x-100' : ''}`}>
            {/* Sombra sólida */}
            <path
              d="M 42 26 L 96 34 L 138 10 L 178 30 L 232 12 L 254 40 L 304 30 L 290 78 L 344 106 L 288 130 L 304 176 L 246 168 L 216 202 L 170 178 L 122 204 L 96 170 L 34 180 L 52 130 L 12 102 L 54 74 Z"
              transform="translate(5, 6)"
              fill="var(--color-ink)"
            />
            {/* Cuerpo estrellado con pico largo a la derecha que conecta con Granito */}
            <path
              d="M 42 26 L 96 34 L 138 10 L 178 30 L 232 12 L 254 40 L 304 30 L 290 78 L 344 106 L 288 130 L 304 176 L 246 168 L 216 202 L 170 178 L 122 204 L 96 170 L 34 180 L 52 130 L 12 102 L 54 74 Z"
              fill={fill}
              stroke="var(--color-ink)"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
          </svg>

          <div className="absolute inset-x-[20%] inset-y-[25%] flex flex-col items-center justify-center text-center">
            <span className="whitespace-nowrap rounded-full border-2 border-ink bg-ink px-2 py-px text-[8px] font-extrabold uppercase tracking-wide text-butter sm:text-[9px]">
              {nombre} · {rol}
            </span>
            <p className="mt-1 font-display text-xs leading-snug text-ink sm:text-sm">
              {frase}
            </p>
          </div>
        </div>
      )}

      {/* 3. GLOBO NUBE DE HISTORIETA (Matchi — nube más alta y ancha en el centro para que la pastilla nunca toque las curvas) */}
      {variante === 'nube' && (
        <div className="relative aspect-[340/220] w-full">
          <svg viewBox="0 0 340 220" fill="none" aria-hidden="true" className={`h-full w-full overflow-visible ${invertido ? '-scale-x-100' : ''}`}>
            {/* Sombra sólida */}
            <path
              d="M 64 38 C 62 12 114 4 148 20 C 172 4 226 6 244 28 C 282 16 320 42 312 78 C 332 96 328 128 308 144 C 318 162 328 176 336 186 C 314 180 294 170 278 158 C 260 184 222 192 194 178 C 168 194 126 192 104 176 C 68 190 24 168 22 124 C 4 102 12 54 46 48 C 48 40 56 38 64 38 Z"
              transform="translate(5, 6)"
              fill="var(--color-ink)"
            />
            {/* Cuerpo de la nube con cola lateral derecha-abajo que conecta directo con Matchi */}
            <path
              d="M 64 38 C 62 12 114 4 148 20 C 172 4 226 6 244 28 C 282 16 320 42 312 78 C 332 96 328 128 308 144 C 318 162 328 176 336 186 C 314 180 294 170 278 158 C 260 184 222 192 194 178 C 168 194 126 192 104 176 C 68 190 24 168 22 124 C 4 102 12 54 46 48 C 48 40 56 38 64 38 Z"
              fill={fill}
              stroke="var(--color-ink)"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
          </svg>

          <div className="absolute left-[19%] right-[19%] top-[24%] bottom-[25%] flex flex-col items-center justify-center text-center">
            <span className="whitespace-nowrap rounded-full border-2 border-ink bg-butter px-1.5 py-px text-[7px] font-extrabold uppercase tracking-normal text-ink sm:text-[7.5px]">
              {nombre} · {rol}
            </span>
            <p className="mt-1 font-display text-[11px] leading-snug text-ink sm:text-xs">
              {frase}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default function NuestraCafeteria() {
  const cafeteriaSrc = getIllustration('cafeteria')
  const [activoMobile, setActivoMobile] = useState('don-espresso')

  return (
    <section id="nosotros" className="relative py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* ── ESCENARIO DE LA CAFETERÍA ── */}
        <div className="relative overflow-hidden rounded-[32px] border-3 border-ink bg-matcha shadow-toon-lg">
          {/* Cielo con trama halftone y rayos de sol */}
          <div className="halftone pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
          <RayosSol
            className="pointer-events-none absolute left-1/2 top-[48%] h-[1350px] w-[1350px] -translate-x-1/2 -translate-y-1/2 opacity-35"
            color="var(--color-butter)"
          />

          {/* Vereda continua en la base del escenario */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 border-t-3 border-ink bg-[#b7aba3] sm:h-24 lg:h-28"
          >
            <div className="h-3 w-full border-b-2 border-ink/40 bg-[#cec3bc]" />
            <div
              className="h-full w-full opacity-35"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, transparent, transparent 68px, var(--color-ink) 68px, var(--color-ink) 71px)',
              }}
            />
          </div>

          {/* ── CUADRO DE TEXTO SUPERIOR VINTAGE (Marquesina con esquinas ornamentadas como en la imagen de referencia) ── */}
          <div className="relative z-20 mx-auto max-w-3xl px-3 pt-5 sm:px-6 sm:pt-6">
            <div className="relative rounded-2xl border-3 border-ink bg-cream px-5 pb-4 pt-6 text-center shadow-toon sm:px-8 sm:pb-4 sm:pt-7">
              {/* Marco interno fileteado y ornamentos en las 4 esquinas */}
              <div className="pointer-events-none absolute inset-1.5 rounded-xl border-2 border-[#b99872]/60" aria-hidden="true" />
              <EsquinaOrnamento className="pointer-events-none absolute left-2 top-2" />
              <EsquinaOrnamento className="pointer-events-none absolute right-2 top-2 rotate-90" />
              <EsquinaOrnamento className="pointer-events-none absolute bottom-2 left-2 -rotate-90" />
              <EsquinaOrnamento className="pointer-events-none absolute bottom-2 right-2 rotate-180" />

              {/* Etiqueta superior superpuesta en el borde del cartel */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 -rotate-1 rounded-xl border-2 border-ink bg-butter px-4 py-0.5 shadow-toon-sm">
                <p className="font-display text-xs uppercase tracking-wider text-ink whitespace-nowrap sm:text-sm">
                  ★ Recién servido desde 1932 ★
                </p>
              </div>

              <h2 className="toon-title text-3xl text-cream-light sm:text-4xl md:text-5xl">
                Nuestra cafetería
              </h2>

              <p className="mx-auto mt-1 max-w-2xl text-sm font-bold leading-relaxed text-ink sm:text-base">
                Bienvenido a la esquina de <strong>CoffeToon</strong>: acá están <strong>Don Espresso</strong>, <strong>Granito</strong> y <strong>Matchi</strong> en el local preparando cada bebida.
              </p>
            </div>
          </div>

          {/* ── COMPOSICIÓN CON LA IMAGEN DE LA CAFETERÍA, EL PIZARRÓN DE TIZA Y LOS 3 PERSONAJES ── */}
          <div className="relative mx-auto -mt-2 w-full px-1 sm:-mt-3 sm:px-4">
            <div className="relative mx-auto w-full max-w-[580px] sm:max-w-[640px] lg:max-w-[680px]">
              {cafeteriaSrc && (
                <img
                  src={cafeteriaSrc}
                  alt="Fachada de la cafetería CoffeToon"
                  loading="lazy"
                  decoding="async"
                  className="relative z-10 mx-auto block h-auto w-full origin-bottom select-none object-contain drop-shadow-[6px_6px_0_var(--color-ink)]"
                />
              )}

              {/* ── PIZARRÓN CON "CoffeToon" ESCRITO EN TIZA EN EL CENTRO DE LA VEREDA (como en la imagen de referencia) ── */}
              <div className="absolute bottom-[1.5%] left-1/2 z-20 w-[34%] min-w-[140px] max-w-[270px] -translate-x-1/2 sm:bottom-[2%]">
                <PizarronTiza />
              </div>

              {/* ── 1. GRANITO más abajo sobre la cornisa izquierda (sin tapar el cartel superior) + Globo estrellado saliendo de él ── */}
              <motion.div
                initial={{ opacity: 0, y: -16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                className="absolute left-[17%] top-[4.5%] z-30 sm:left-[19%] sm:top-[5.5%]"
              >
                <button
                  type="button"
                  onClick={() => setActivoMobile('granito')}
                  aria-label="Ver globo de Granito"
                  className="group focus:outline-none"
                >
                  <Mascota
                    name="granito"
                    alt="Granito saludando desde la cornisa de la cafetería"
                    animation="bounce"
                    className="h-24 w-22 drop-shadow-[3px_3px_0_var(--color-ink)] transition-transform group-hover:scale-110 sm:h-30 sm:w-28 md:h-36 md:w-34"
                  />
                </button>
              </motion.div>

              {/* Globo estrellado conectado directamente a Granito */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15, type: 'spring', stiffness: 240, damping: 18 }}
                className="hidden lg:absolute lg:-left-[14%] lg:top-[4%] lg:z-30 lg:block lg:w-52"
              >
                <GloboComicSVG
                  variante="explosion"
                  fill={PERSONAJES_ESCENA[1].fill}
                  nombre={PERSONAJES_ESCENA[1].nombre}
                  rol={PERSONAJES_ESCENA[1].rol}
                  frase={PERSONAJES_ESCENA[1].frase}
                  className="-rotate-2"
                />
              </motion.div>

              {/* ── 2. DON ESPRESSO en la vereda izquierda + Globo ovalado saliendo directo de él ── */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, type: 'spring', stiffness: 220, damping: 18 }}
                className="absolute bottom-[4%] left-[4%] z-30 sm:left-[6%]"
              >
                <button
                  type="button"
                  onClick={() => setActivoMobile('don-espresso')}
                  aria-label="Ver globo de Don Espresso"
                  className="group focus:outline-none"
                >
                  <Mascota
                    name="don-espresso"
                    alt="Don Espresso parado en la vereda de la cafetería"
                    animation="wiggle"
                    className="h-26 w-22 drop-shadow-[4px_4px_0_var(--color-ink)] transition-transform group-hover:scale-105 sm:h-36 sm:w-30 md:h-44 md:w-38"
                  />
                </button>
              </motion.div>

              {/* Globo ovalado al lado derecho de Don Espresso (sobre la vidriera izquierda, la cola sale directo de Don Espresso) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 240, damping: 18 }}
                className="hidden lg:absolute lg:bottom-[25%] lg:-left-[20%] lg:z-30 lg:block lg:w-52"
              >
                <GloboComicSVG
                  variante="ovalo"
                  fill={PERSONAJES_ESCENA[0].fill}
                  nombre={PERSONAJES_ESCENA[0].nombre}
                  rol={PERSONAJES_ESCENA[0].rol}
                  frase={PERSONAJES_ESCENA[0].frase}
                  invertido
                  className="-rotate-2"
                />
              </motion.div>

              {/* ── 3. MATCHI en la vereda derecha + Globo nube saliendo directo de ella hacia la izquierda ── */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15, type: 'spring', stiffness: 220, damping: 18 }}
                className="absolute bottom-[4%] right-[4%] z-30 sm:right-[6%]"
              >
                <button
                  type="button"
                  onClick={() => setActivoMobile('matchi')}
                  aria-label="Ver globo de Matchi"
                  className="group focus:outline-none"
                >
                  <Mascota
                    name="matchi"
                    alt="Matchi saludando en la vereda de la cafetería"
                    animation="float"
                    className="h-26 w-22 drop-shadow-[4px_4px_0_var(--color-ink)] transition-transform group-hover:scale-105 sm:h-36 sm:w-30 md:h-44 md:w-38"
                  />
                </button>
              </motion.div>

              {/* Globo nube al lado izquierdo de Matchi (sobre la vidriera derecha, la cola sale directo de Matchi) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25, type: 'spring', stiffness: 240, damping: 18 }}
                className="hidden lg:absolute lg:bottom-[25%] lg:-right-[20%] lg:z-30 lg:block lg:w-52"
              >
                <GloboComicSVG
                  variante="nube"
                  fill={PERSONAJES_ESCENA[2].fill}
                  nombre={PERSONAJES_ESCENA[2].nombre}
                  rol={PERSONAJES_ESCENA[2].rol}
                  frase={PERSONAJES_ESCENA[2].frase}
                  invertido
                  className="rotate-2"
                />
              </motion.div>

              <Destello className="absolute left-[6%] top-[36%] z-20 h-6 w-6 sm:h-8 sm:w-8" />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { motion } from 'motion/react'
import { getProductImage } from '../../data/imagenes.js'
import Logo, { EmblemaToony } from '../marca/Logo.jsx'
import Mascota from '../marca/Mascota.jsx'
import Destello from '../marca/Destello.jsx'
import DivisorOndulado from '../marca/DivisorOndulado.jsx'
import BotonToon from '../interfaz/BotonToon.jsx'
import { CommentIcon, HeartIcon, InstagramIcon } from '../interfaz/Iconos.jsx'

const PUBLICACIONES = [
  {
    id: 'cookies-latte',
    productId: 'cookies-latte',
    fecha: 'Hace 2 h',
    likesBase: 418,
    comentarios: 34,
    etiqueta: '¡El favorito!',
    caption: 'Cuando la cookie se tira de cabeza en la crema chantilly 🍪✨ ¿Quién viene hoy por su Cookies Latte?',
  },
  {
    id: 'matcha-latte',
    productId: 'matcha-latte',
    fecha: 'Ayer',
    likesBase: 362,
    comentarios: 27,
    etiqueta: 'Momento Matchi',
    caption: 'Matchi batiendo té verde ceremonial desde las 8 AM 🍵💚 Pedilo con leche de almendras o avena.',
  },
  {
    id: 'espresso-tonic',
    productId: 'espresso-tonic',
    fecha: 'Hace 3 días',
    likesBase: 512,
    comentarios: 49,
    etiqueta: '¡Boing refrescante!',
    caption: 'Doble shot de Don Espresso + tónica helada + rodaja de limón 🍋⚡ El combo imbatible de la tarde.',
  },
  {
    id: 'submarino',
    productId: 'submarino',
    fecha: 'Hace 5 días',
    likesBase: 489,
    comentarios: 41,
    etiqueta: '¡Glup glup!',
    caption: 'Tableta de chocolate amargo sumergiéndose en leche bien caliente 🍫🥛 Clásico porteño en versión cartoon.',
  },
]

export default function RedesSociales() {
  const [siguiendo, setSiguiendo] = useState(false)
  const [likes, setLikes] = useState({})

  const toggleLike = (id) => {
    setLikes((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section id="redes" className="relative bg-cream-light">
      <DivisorOndulado fill="var(--color-cream-light)" className="bg-cream" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:px-8 md:py-20">
        {/* Encabezado de sección */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-hand text-2xl text-coral-dark md:text-3xl">¡Seguí nuestras aventuras!</p>
          <h2 className="toon-title mt-1 text-4xl text-butter sm:text-5xl md:text-6xl">
            En las redes
          </h2>
          <p className="mt-3 text-base text-roast sm:text-lg">
            Subimos dibujos, recetas nuevas y las travesuras de Toony, Don Espresso, Matchi y Granito todos los días en nuestro Instagram oficial.
          </p>
        </div>

        {/* Tarjeta del perfil de Instagram @CaffeToon */}
        <div className="relative mt-10 overflow-hidden rounded-[var(--radius-blob)] border-3 border-ink bg-cream p-5 shadow-toon-lg sm:p-7 md:p-8">
          <div className="halftone pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

          {/* Cabecera del perfil */}
          <div className="relative flex flex-col items-center justify-between gap-6 border-b-3 border-dashed border-ink/40 pb-6 lg:flex-row">
            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
              <div className="relative">
                <EmblemaToony className="h-20 w-20 sm:h-24 sm:w-24" />
                <span className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full border-2 border-ink bg-coral text-cream-light shadow-toon-sm">
                  <InstagramIcon className="h-4 w-4" />
                </span>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <Logo size="sm" label="Caffe" />
                  <span className="rounded-full border-2 border-ink bg-butter px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider">
                    @caffetoon
                  </span>
                </div>
                <p className="mt-1.5 max-w-xl text-sm font-medium text-roast sm:text-base">
                  ☕ Cafetería animada desde 1932 · Belgrano 250, La Rioja · Bebidas con personalidad hechas a tu medida ✨
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs font-extrabold uppercase tracking-wide text-roast sm:justify-start sm:text-sm">
                  <span>
                    <strong className="text-base text-ink">193</strong> publicaciones
                  </span>
                  <span>
                    <strong className="text-base text-ink">{siguiendo ? '19,3K' : '19,2K'}</strong> seguidores
                  </span>
                  <span>
                    <strong className="text-base text-ink">1932</strong> seguidos
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <BotonToon
                variant={siguiendo ? 'matcha' : 'primary'}
                size="md"
                icon={<InstagramIcon className="h-5 w-5" />}
                onClick={() => setSiguiendo((v) => !v)}
              >
                {siguiendo ? '¡Siguiendo a @CaffeToon!' : 'Seguir a @CaffeToon'}
              </BotonToon>
            </div>
          </div>

          {/* Grilla de posts de Instagram */}
          <div className="relative mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PUBLICACIONES.map((post, i) => {
              const liked = Boolean(likes[post.id])
              const count = post.likesBase + (liked ? 1 : 0)

              return (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.08, type: 'spring', stiffness: 240, damping: 20 }}
                  className="group flex flex-col overflow-hidden rounded-[var(--radius-blob-alt)] border-3 border-ink bg-cream-light shadow-toon transition-transform duration-300 ease-[var(--ease-boing)] hover:-translate-y-1.5 hover:shadow-toon-lg"
                >
                  {/* Cabecera del post */}
                  <div className="flex items-center justify-between border-b-2 border-ink bg-cream px-3 py-2">
                    <div className="flex items-center gap-2">
                      <EmblemaToony className="h-7 w-7" />
                      <span className="text-xs font-extrabold">CaffeToon</span>
                    </div>
                    <span className="text-[11px] font-bold text-roast/70">{post.fecha}</span>
                  </div>

                  {/* Imagen del post */}
                  <div className="relative aspect-square overflow-hidden border-b-2 border-ink bg-cream">
                    <img
                      src={getProductImage(post.productId)}
                      alt={post.caption}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-boing)] group-hover:scale-105"
                    />
                    <span className="absolute right-2.5 top-2.5 rotate-3 rounded-md border-2 border-ink bg-butter px-2 py-0.5 font-hand text-base leading-none shadow-toon-sm">
                      {post.etiqueta}
                    </span>
                    <Destello className="absolute bottom-2 left-2.5 h-6 w-6 opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>

                  {/* Acciones y caption */}
                  <div className="flex flex-1 flex-col justify-between gap-2 p-3.5">
                    <p className="text-xs leading-relaxed text-roast sm:text-sm">
                      <strong className="mr-1 text-ink">@caffetoon</strong>
                      {post.caption}
                    </p>

                    <div className="mt-2 flex items-center justify-between border-t-2 border-dashed border-ink/25 pt-2 text-xs font-extrabold">
                      <button
                        type="button"
                        onClick={() => toggleLike(post.id)}
                        aria-pressed={liked}
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition ${liked ? 'bg-coral text-ink shadow-toon-sm' : 'hover:bg-coral/20 text-roast'
                          }`}
                      >
                        <HeartIcon className="h-4 w-4" filled={liked} />
                        <span className="tabular-nums">{count}</span>
                      </button>

                      <span className="inline-flex items-center gap-1 text-roast/75">
                        <CommentIcon className="h-4 w-4" />
                        <span className="tabular-nums">{post.comentarios}</span>
                      </span>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>

          {/* Tira inferior con los personajes saludando a los seguidores */}
          <div className="relative mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border-3 border-ink bg-butter px-5 py-4 shadow-toon-sm sm:flex-row">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <Mascota name="toony-celebrate" animation="bounce" className="h-16 w-16 shrink-0" />
              <div>
                <p className="font-display text-xl sm:text-2xl">¡Etiquetanos en tu foto con #CaffeToon!</p>
                <p className="text-xs font-bold text-roast sm:text-sm">
                  Las mejores fotos con tu vaso salen en nuestras historias destacadas junto a Toony.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Mascota name="don-espresso" animation="wiggle" className="h-14 w-12" />
              <Mascota name="matchi" animation="float" className="h-14 w-12" />
              <Mascota name="granito" animation="bounce" className="h-12 w-12" />
            </div>
          </div>
        </div>
      </div>

      <DivisorOndulado fill="var(--color-ink)" className="bg-cream-light" />
    </section>
  )
}

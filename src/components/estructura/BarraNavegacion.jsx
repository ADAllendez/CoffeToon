import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Logo from '../marca/Logo.jsx'
import Mascota from '../marca/Mascota.jsx'
import { CartIcon, CloseIcon, MenuIcon } from '../interfaz/Iconos.jsx'

export const ENLACES_NAV = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'nosotros', label: 'Nuestra cafetería' },
  { id: 'menu', label: 'Menú' },
  { id: 'redes', label: 'Redes' },
  { id: 'contacto', label: 'Contacto' },
]

/** Subrayado "garabato" que se dibuja al hover / cuando el link está activo. */
function Garabato({ active }) {
  return (
    <svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-1.5 left-0 h-2.5 w-full">
      <path
        d="M2 7c10-6 18 4 28-1s18-5 28 0 18 5 28 0 10-3 12-2"
        fill="none"
        stroke="var(--color-coral)"
        strokeWidth="4"
        strokeLinecap="round"
        pathLength="1"
        strokeDasharray="1"
        className={`transition-[stroke-dashoffset] duration-500 ease-out group-hover:[stroke-dashoffset:0] ${active ? '[stroke-dashoffset:0]' : '[stroke-dashoffset:1]'}`}
      />
    </svg>
  )
}

export default function BarraNavegacion({ cartCount = 0, onCartClick, activeId: propActiveId, fixed = true }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [currentSection, setCurrentSection] = useState(propActiveId ?? 'inicio')

  const activeId = propActiveId ?? currentSection

  useEffect(() => {
    if (!fixed) return
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [fixed])

  // Detecta automáticamente la sección visible al hacer scroll
  useEffect(() => {
    if (propActiveId) return
    const elements = ENLACES_NAV.map((l) => document.getElementById(l.id)).filter(Boolean)
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setCurrentSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.25, 0.5] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [propActiveId])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const scrollToSection = (e, id) => {
    const target = document.getElementById(id)
    if (target) {
      e.preventDefault()
      setOpen(false)
      setCurrentSection(id)
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      setOpen(false)
    }
  }

  return (
    <header className={`${fixed ? 'fixed inset-x-0 top-0' : 'relative'} z-50 px-3 transition-[padding] duration-300 md:px-6 ${scrolled ? 'pt-2' : 'pt-3 md:pt-5'}`}>
      <nav
        aria-label="Principal"
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border-3 border-ink bg-cream-light pl-3 pr-2 transition-all duration-300 sm:pl-4 md:pl-6 ${scrolled ? 'py-1.5 shadow-toon' : 'py-2 shadow-toon-sm'}`}
      >
        <a
          href="#inicio"
          onClick={(e) => scrollToSection(e, 'inicio')}
          aria-label="CoffeToon, ir al inicio"
          className="shrink-0"
        >
          <Logo size="sm" />
        </a>

        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {ENLACES_NAV.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                aria-current={activeId === link.id ? 'true' : undefined}
                className="group relative py-2 text-[0.95rem] font-bold transition-colors hover:text-coral-dark"
              >
                {link.label}
                <Garabato active={activeId === link.id} />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCartClick}
            aria-label={`Abrir carrito, ${cartCount} ${cartCount === 1 ? 'producto' : 'productos'}`}
            className="group relative grid h-11 w-11 place-items-center rounded-full border-3 border-ink bg-butter shadow-toon-sm transition-transform duration-200 ease-[var(--ease-boing)] hover:-rotate-12 hover:scale-105 active:scale-95 sm:h-12 sm:w-12"
          >
            <CartIcon />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.4, 1] }}
                  exit={{ scale: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full border-2 border-ink bg-coral px-1 text-xs font-extrabold tabular-nums text-cream-light"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir menú"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center rounded-full border-3 border-ink bg-coral text-cream-light shadow-toon-sm sm:h-12 sm:w-12 lg:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </nav>

      {/* Menú mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            initial={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 3rem) 2.5rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)' }}
            transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-butter lg:hidden"
          >
            <div className="halftone pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
            <div className="relative flex items-center justify-between px-5 pt-4 sm:px-6 sm:pt-5">
              <Logo size="sm" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar menú"
                className="grid h-11 w-11 place-items-center rounded-full border-3 border-ink bg-cream-light shadow-toon-sm sm:h-12 sm:w-12"
              >
                <CloseIcon />
              </button>
            </div>
            <ul className="relative mt-8 flex flex-col gap-2 px-6 sm:mt-10 sm:gap-3 sm:px-8">
              {ENLACES_NAV.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.06, type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => scrollToSection(e, link.id)}
                    className="toon-title block py-1 text-4xl text-cream-light sm:text-5xl"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <Mascota name="toony-celebrate" animation="bounce" className="relative mx-auto mt-auto h-48 w-40 pt-4 sm:h-64 sm:w-56" />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

/** Íconos de trazo grueso, coherentes con las ilustraciones. */
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const CartIcon = ({ className = 'h-6 w-6' }) => (
  <svg {...base} className={className}>
    <path d="M5 8h14l-1.4 11.2a2 2 0 0 1-2 1.8H8.4a2 2 0 0 1-2-1.8z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
)
export const MenuIcon = ({ className = 'h-6 w-6' }) => (
  <svg {...base} className={className}>
    <path d="M4 7h16M4 12h11M4 17h16" />
  </svg>
)
export const CloseIcon = ({ className = 'h-6 w-6' }) => (
  <svg {...base} className={className}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)
export const PlusIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...base} className={className}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)
export const MinusIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...base} className={className}>
    <path d="M5 12h14" />
  </svg>
)
export const TrashIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...base} className={className}>
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
  </svg>
)
export const ArrowIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...base} className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)
export const CoffeeIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...base} className={className}>
    <path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2c-1 1.2 1 2.3 0 3.5M12 2c-1 1.2 1 2.3 0 3.5" />
  </svg>
)
export const SparkIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...base} className={className}>
    <path d="M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7Z" />
  </svg>
)
export const InstagramIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...base} className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)
export const HeartIcon = ({ className = 'h-5 w-5', filled = false }) => (
  <svg {...base} fill={filled ? 'currentColor' : 'none'} className={className}>
    <path d="M12 20.5s-7.5-4.7-9.3-9A5.4 5.4 0 0 1 12 6a5.4 5.4 0 0 1 9.3 5.5c-1.8 4.3-9.3 9-9.3 9Z" />
  </svg>
)
export const CommentIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...base} className={className}>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
)
export const MapPinIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...base} className={className}>
    <path d="M12 21s-7-5.8-7-11a7 7 0 1 1 14 0c0 5.2-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)
export const ClockIcon = ({ className = 'h-5 w-5' }) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </svg>
)

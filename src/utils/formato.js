const arsFormatter = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

/** 4300 → "$ 4.300" */
export const formatPrice = (value) => arsFormatter.format(value)

/** 600 → "+$ 600" (vacío si no hay recargo) */
export const formatSurcharge = (value) => (value > 0 ? `+${formatPrice(value)}` : '')

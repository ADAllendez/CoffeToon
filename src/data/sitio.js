/** Datos generales del sitio (ficticios). */
export const site = {
  name: 'CaffeToon',
  tagline: 'Café con mucha personalidad',
  description:
    'Una cafetería sacada de un dibujo animado de los años 30. Bebidas hechas a tu manera, servidas con una sonrisa enorme.',
  address: 'Belgrano 250, La Rioja',
  phone: '+54 380444402',
  whatsapp: '54 380444402',
  email: 'hola@caffetoon.com.ar',
  instagramHandle: '@caffetoon',
  instagramName: 'CaffeToon',
  hours: [
    { days: 'Lunes a viernes', time: '8:00 a 20:00' },
    { days: 'Sábados', time: '9:00 a 21:00' },
    { days: 'Domingos y feriados', time: '10:00 a 19:00' },
  ],
  socials: [
    { id: 'instagram', label: 'Instagram', handle: '@caffetoon', url: '#redes' },
    { id: 'tiktok', label: 'TikTok', handle: '@caffetoon.ok', url: '#redes' },
    { id: 'whatsapp', label: 'WhatsApp', handle: '+54 11 1932-2025', url: 'https://wa.me/54 380444402' },
  ],
  /** Costo fijo de envío en ARS. */
  shippingCost: 1500,
  /** Tiempo estimado de preparación en minutos. */
  prepTime: { retiro: '10–15', envio: '30–45' },
}

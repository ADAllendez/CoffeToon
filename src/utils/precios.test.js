import { describe, expect, it } from 'vitest'
import { getProductImage } from '../data/imagenes.js'
import { getProductById, products } from '../data/menu.js'
import { buildLineId, calcTotals, calcUnitPrice, getDefaultSelections, normalizeSelections, validateSelections } from './precios.js'

describe('precios', () => {
  const latte = getProductById('latte')
  const espresso = getProductById('espresso')

  it('todos los productos de la carta tienen imagen asignada', () => {
    for (const p of products) {
      expect(getProductImage(p.id), `Falta imagen para ${p.id}`).toBeTruthy()
    }
  })

  it('precio por defecto = precio base', () => {
    for (const p of products) expect(calcUnitPrice(p, getDefaultSelections(p))).toBe(p.precio)
  })

  it('suma recargos de tamaño, café y leche vegetal', () => {
    const sel = { tamano: 'mediano', cafe: 'doble', leche: 'normal', lecheTipo: 'vegetal', endulzante: 'azucar' }
    expect(calcUnitPrice(latte, sel)).toBe(4300 + 600 + 1200 + 600)
  })

  it('"Sin leche" anula el tipo de leche y su recargo', () => {
    const sel = normalizeSelections(latte, { leche: 'sin', lecheTipo: 'vegetal' })
    expect(sel.lecheTipo).toBeUndefined()
    expect(calcUnitPrice(latte, { leche: 'sin', lecheTipo: 'vegetal' })).toBe(4300)
  })

  it('el espresso no admite opciones de leche ni tamaño', () => {
    expect(validateSelections(espresso, { leche: 'extra' })).toHaveLength(1)
    expect(calcUnitPrice(espresso, { leche: 'extra', tamano: 'grande' })).toBe(2800)
  })

  it('opciones inexistentes vuelven al valor por defecto', () => {
    expect(normalizeSelections(latte, { tamano: 'gigante' }).tamano).toBe('pequeno')
  })

  it('lineId distingue personalizaciones y no depende del orden', () => {
    const a = buildLineId('latte', { tamano: 'mediano', cafe: 'doble' })
    const b = buildLineId('latte', { cafe: 'doble', tamano: 'mediano' })
    const c = buildLineId('latte', { tamano: 'grande', cafe: 'doble' })
    expect(a).toBe(b)
    expect(a).not.toBe(c)
  })

  it('totales con y sin envío', () => {
    const lines = [{ unitPrice: 4300, quantity: 2 }, { unitPrice: 2800, quantity: 1 }]
    expect(calcTotals(lines)).toEqual({ subtotal: 11400, shipping: 0, total: 11400 })
    expect(calcTotals(lines, { shippingCost: 1500 }).total).toBe(12900)
    expect(calcTotals([], { shippingCost: 1500 }).total).toBe(0)
  })
})

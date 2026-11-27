import { GROUPS, GROUP_ORDER } from '../data/personalizaciones.js'

/** Grupos de personalización que aplican a un producto, en orden de visualización. */
export function getProductGroups(product) {
  return GROUP_ORDER.filter((id) => product.grupos?.includes(id)).map((id) => GROUPS[id])
}

/** Un grupo es visible salvo que dependa de otro con una opción que lo anule. */
export function isGroupVisible(group, selections) {
  if (!group.dependeDe) return true
  const { grupo, ocultarSi } = group.dependeDe
  return !ocultarSi.includes(selections[grupo])
}

export function getDefaultSelections(product) {
  const selections = {}
  for (const group of getProductGroups(product)) {
    const def = group.opciones.find((o) => o.porDefecto) ?? group.opciones[0]
    selections[group.id] = def.id
  }
  return normalizeSelections(product, selections)
}

/**
 * Devuelve una selección válida y completa: completa grupos faltantes con su opción por defecto,
 * descarta opciones inexistentes, grupos que no aplican y grupos ocultos por dependencia.
 */
export function normalizeSelections(product, selections = {}) {
  const groups = getProductGroups(product)
  const result = {}
  for (const group of groups) {
    const chosen = selections[group.id]
    const exists = group.opciones.some((o) => o.id === chosen)
    result[group.id] = exists ? chosen : (group.opciones.find((o) => o.porDefecto) ?? group.opciones[0]).id
  }
  for (const group of groups) {
    if (!isGroupVisible(group, result)) delete result[group.id]
  }
  return result
}

/** Lista de errores de una selección (vacía si es válida). No modifica la selección. */
export function validateSelections(product, selections = {}) {
  const errors = []
  const groups = getProductGroups(product)
  const allowed = new Set(groups.map((g) => g.id))
  for (const [groupId, optionId] of Object.entries(selections)) {
    if (!allowed.has(groupId)) {
      errors.push(`"${groupId}" no aplica a ${product.nombre}`)
      continue
    }
    const group = GROUPS[groupId]
    if (!group.opciones.some((o) => o.id === optionId)) {
      errors.push(`Opción inválida en ${group.nombre}`)
    } else if (!isGroupVisible(group, selections)) {
      errors.push(`${group.nombre} no es compatible con la selección actual`)
    }
  }
  return errors
}

/** Detalle legible de cada personalización aplicada (solo grupos visibles). */
export function describeSelections(product, selections) {
  const normalized = normalizeSelections(product, selections)
  return getProductGroups(product)
    .filter((group) => group.id in normalized)
    .map((group) => {
      const option = group.opciones.find((o) => o.id === normalized[group.id])
      return {
        grupoId: group.id,
        tipo_personalizacion: group.nombre,
        opcionId: option.id,
        opcion_seleccionada: option.nombre,
        precio_adicional: option.precio_adicional,
        esPorDefecto: Boolean(option.porDefecto),
      }
    })
}

/** Precio unitario = precio base + suma de recargos. */
export function calcUnitPrice(product, selections) {
  return describeSelections(product, selections).reduce(
    (total, item) => total + item.precio_adicional,
    product.precio,
  )
}

/**
 * Identificador único de una línea del carrito.
 * Dos bebidas iguales con personalizaciones distintas generan IDs distintos.
 */
export function buildLineId(productId, selections) {
  const parts = Object.keys(selections)
    .sort()
    .map((key) => `${key}:${selections[key]}`)
  return `${productId}|${parts.join(',')}`
}

/** Totales de un pedido a partir de líneas `{ unitPrice, quantity }`. */
export function calcTotals(lines, { shippingCost = 0 } = {}) {
  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0)
  const shipping = lines.length > 0 ? shippingCost : 0
  return { subtotal, shipping, total: subtotal + shipping }
}

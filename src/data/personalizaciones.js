/**
 * Grupos de personalización y recargos.
 * Todos los precios están en ARS. Para cambiar un recargo, editá `precio_adicional`.
 *
 * - `porDefecto`: opción preseleccionada.
 * - `dependeDe`: el grupo se oculta si otro grupo tiene alguna de las opciones indicadas
 *   (ej. "Tipo de leche" no aplica si se eligió "Sin leche").
 */
export const GROUPS = {
  tamano: {
    id: 'tamano',
    nombre: 'Tamaño',
    ayuda: '¿Cuánta energía necesitás hoy?',
    opciones: [
      { id: 'pequeno', nombre: 'Pequeño', corto: 'S', precio_adicional: 0, porDefecto: true },
      { id: 'mediano', nombre: 'Mediano', corto: 'M', precio_adicional: 600 },
      { id: 'grande', nombre: 'Grande', corto: 'L', precio_adicional: 1100 },
    ],
  },
  cafe: {
    id: 'cafe',
    nombre: 'Cantidad de café',
    ayuda: 'Más café, más ¡boing!',
    opciones: [
      { id: 'normal', nombre: 'Normal', precio_adicional: 0, porDefecto: true },
      { id: 'extra', nombre: 'Extra café', precio_adicional: 700 },
      { id: 'doble', nombre: 'Doble café', precio_adicional: 1200 },
    ],
  },
  leche: {
    id: 'leche',
    nombre: 'Cantidad de leche',
    ayuda: 'Cremosa o directa al grano.',
    opciones: [
      { id: 'normal', nombre: 'Normal', precio_adicional: 0, porDefecto: true },
      { id: 'extra', nombre: 'Extra leche', precio_adicional: 400 },
      { id: 'sin', nombre: 'Sin leche', precio_adicional: 0 },
    ],
  },
  lecheTipo: {
    id: 'lecheTipo',
    nombre: 'Tipo de leche',
    ayuda: 'Elegí la que más te guste.',
    dependeDe: { grupo: 'leche', ocultarSi: ['sin'] },
    opciones: [
      { id: 'entera', nombre: 'Leche entera', precio_adicional: 0, porDefecto: true },
      { id: 'descremada', nombre: 'Leche descremada', precio_adicional: 0 },
      { id: 'vegetal', nombre: 'Leche vegetal', precio_adicional: 600 },
    ],
  },
  endulzante: {
    id: 'endulzante',
    nombre: 'Endulzante',
    ayuda: 'Un toque dulce (o ninguno).',
    opciones: [
      { id: 'sin-azucar', nombre: 'Sin azúcar', precio_adicional: 0, porDefecto: true },
      { id: 'azucar', nombre: 'Con azúcar', precio_adicional: 0 },
      { id: 'edulcorante', nombre: 'Con edulcorante', precio_adicional: 0 },
    ],
  },
}

/** Orden en el que se muestran los grupos en el personalizador. */
export const GROUP_ORDER = ['tamano', 'cafe', 'leche', 'lecheTipo', 'endulzante']

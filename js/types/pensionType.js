// js/types/pensionType.js

/**
 * Definición del shape que va a tener una pensión en el frontend.
 * Esto NO crea un tipo real como en TypeScript, pero sirve:
 * - para documentar el modelo
 * - para que editores con soporte JSDoc ayuden con autocompletado
 *
 * @typedef {Object} Pension
 * @property {string} clavesp        - Clave del servidor público
 * @property {string} nombresp       - Nombre completo del servidor público
 * @property {string} rfc            - RFC del servidor público
 * @property {string} fechaini       - Fecha de inicio de la pensión
 * @property {string} nombrepension  - Nombre de la persona que recibe la pensión
 * @property {string} tipo_desc      - Tipo de pensión (ej. "S-INT")
 * @property {number} altaqna        - Quincena de alta
 * @property {number} altano         - Año de alta
 * @property {number} porcentaje     - Porcentaje de descuento
 * @property {number} importe        - Importe de la pensión
 * @property {string} referencia     - Referencia de la pensión
 */

/**
 * Normaliza / mapea el objeto crudo que viene de la API
 * a nuestro modelo Pension.
 *
 * Ventajas:
 * - Si la API cambia nombres o formatos, solo se ajusta aquí.
 * - Nos aseguramos de que siempre haya tipos consistentes:
 *   strings como strings, números como números.
 *
 * @param {any} raw - Objeto tal cual viene de la API
 * @returns {Pension} - Objeto ya con la forma que usamos en el front
 */
function mapToPension(raw) {
  return {
    // String(...) garantiza que siempre sea string aunque venga null/undefined
    clavesp: String(raw.clavesp ?? ''),
    nombresp: String(raw.nombresp ?? ''),
    rfc: String(raw.rfc ?? ''),
    fechaini: String(raw.fechaini ?? ''),
    nombrepension: String(raw.nombrepension ?? ''),
    tipo_desc: String(raw.tipo_desc ?? ''),

    // Number(...) fuerza a número; con ?? 0 evitamos NaN si viene vacío
    altaqna: Number(raw.altaqna ?? 0),
    altano: Number(raw.altano ?? 0),
    porcentaje: Number(raw.porcentaje ?? 0),
    importe: Number(raw.importe ?? 0),

    referencia: String(raw.referencia ?? ''),
  };
}

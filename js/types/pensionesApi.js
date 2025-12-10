// js/api/pensionesApi.js

// URL base del backend donde está corriendo la API
const BASE_URL_API = 'http://10.0.32.83:8081';

// URL completa del endpoint de pensiones (tal cual aparece en Swagger)
const PENSIONES_URL = `${BASE_URL_API}/api/pensionesGLINK/consultar`;

/**
 * Estructura de los datos que enviamos en el body del POST
 *
 * @typedef {Object} ConsultaPensionesPayload
 * @property {string} neyemp - Clave del servidor público
 * @property {string} negomn - Nombre del servidor público
 * @property {string} rfc    - RFC del servidor público
 */

/**
 * Llama al endpoint de pensiones GLINK y regresa la lista de pensiones
 *
 * @param {ConsultaPensionesPayload} payload - Datos de búsqueda (neyemp, negomn, rfc)
 * @returns {Promise<Pension[]>}            - Promesa con el arreglo de pensiones
 */
async function consultarPensiones(payload) {
  // Log de apoyo para ver qué se está enviando y a qué URL
  console.log('Consultando:', PENSIONES_URL, 'payload:', payload);

  // Petición HTTP POST al backend
  const res = await fetch(PENSIONES_URL, {
    method: 'POST',
    headers: {
      // Indicamos que el cuerpo va en formato JSON
      'Content-Type': 'application/json',
      // Aquí iría un Authorization si algún día se necesita
      // 'Authorization': 'Bearer TU_TOKEN',
    },
    // Convertimos el objeto JS a JSON para enviarlo
    body: JSON.stringify(payload),
  });

  // Si la respuesta no está en el rango 200–299, lanzamos error
  if (!res.ok) {
    throw new Error(`Error HTTP ${res.status}`);
  }

  // Parseamos la respuesta como JSON
  const rawData = await res.json();

  // La API debe regresar un arreglo de objetos; si no, algo salió mal
  if (!Array.isArray(rawData)) {
    throw new Error('La respuesta no es un arreglo');
  }

  // Normalizamos cada item usando nuestro mapper a tipo Pension
  return rawData.map(mapToPension);
}

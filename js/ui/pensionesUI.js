// js/ui/pensionesUI.js

/**
 * Actualiza el mensaje de estado que aparece arriba de la tabla
 * (ej. "Consultando...", "Error", "Se encontraron X pensiones", etc.)
 *
 * @param {string} message - Texto a mostrar
 * @param {('info'|'error')} [type='info'] - Tipo de estado (para estilos CSS)
 */
function setEstado(message, type = 'info') {
  // Buscamos el elemento donde se muestra el estado
  const estado = document.getElementById('estado');
  if (!estado) return; // Si no existe, salimos sin romper nada

  // Cambiamos el texto que ve el usuario
  estado.textContent = message;

  // Reseteamos las clases para no acumular estilos anteriores
  estado.className = '';

  // Agregamos la clase según el tipo de mensaje ("info", "error", etc.)
  // En CSS puedes tener algo como:
  // .info { color: azul } .error { color: rojo }
  estado.classList.add(type);
}

/**
 * Pinta en la tabla la lista de pensiones recibida desde la API
 *
 * @param {Pension[]} pensiones - Arreglo de pensiones ya mapeadas con mapToPension
 */
function renderPensiones(pensiones) {
  // Seleccionamos el <tbody> de la tabla donde vamos a insertar las filas
  const tbody = document.querySelector('#tablaPensiones tbody');
  if (!tbody) return;

  // Si no hay pensiones, mostramos una fila con mensaje vacío
  if (!pensiones.length) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7">No se encontraron pensiones para los datos proporcionados.</td>
      </tr>
    `;
    return;
  }

  // Si sí hay pensiones, generamos las filas dinámicamente
  // Usamos .map para transformar cada Pension en un <tr> y luego .join('') para unir todo en un solo string
  tbody.innerHTML = pensiones
    .map(
      (p) => `
        <tr>
          <td>${p.clavesp}</td>
          <td>${p.nombresp}</td>
          <td>${p.nombrepension}</td>
          <td>${p.tipo_desc}</td>
          <td>${p.porcentaje}%</td>
          <td>${p.importe.toFixed(2)}</td>
          <td>${p.referencia}</td>
        </tr>
      `
    )
    .join('');
}

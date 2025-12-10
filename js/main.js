// js/main.js

// Esperamos a que el DOM esté listo antes de tocar elementos del HTML
document.addEventListener('DOMContentLoaded', () => {
  // Obtenemos el formulario de consulta de pensiones
  const form = document.getElementById('pensionesForm');

  // Si por alguna razón no existe el form, no hacemos nada
  if (!form) return;

  // Escuchamos el evento submit del formulario
  form.addEventListener('submit', async (event) => {
    // Evitamos que el formulario recargue la página por defecto
    event.preventDefault();

    // Leemos los valores de los inputs y quitamos espacios extra
    const neyemp = document.getElementById('neyemp').value.trim();
    const negomn = document.getElementById('negomn').value.trim();
    const rfc = document.getElementById('rfc').value.trim();

    // Validación rápida: si falta algún campo, mostramos error y no llamamos a la API
    if (!neyemp || !negomn || !rfc) {
      setEstado('Llena todos los campos para consultar.', 'error');
      return;
    }

    // Mostramos mensaje de “cargando” mientras hacemos la petición
    setEstado('Consultando pensiones...', 'info');

    try {
      // Llamamos a la API con los datos del formulario
      const pensiones = await consultarPensiones({ neyemp, negomn, rfc });

      // Pintamos las pensiones en la tabla
      renderPensiones(pensiones);

      // Actualizamos el estado con el número de resultados
      setEstado(`Se encontraron ${pensiones.length} pensión(es).`, 'info');
    } catch (error) {
      // Si algo falla (error HTTP, CORS, etc.), lo mostramos en consola
      console.error(error);

      // Mostramos mensaje de error al usuario
      setEstado('Ocurrió un error al consultar pensiones.', 'error');

      // Limpiamos la tabla para no dejar datos viejos
      renderPensiones([]);
    }
  });
});

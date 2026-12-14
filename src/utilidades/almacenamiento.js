/**
 * Utilidades para leer y guardar datos en localStorage de forma segura.
 */

export function leerDeLocalStorage(clave, valorPorDefecto) {
  try {
    const guardado = window.localStorage.getItem(clave);
    return guardado ? JSON.parse(guardado) : valorPorDefecto;
  } catch (error) {
    console.error(`Error al leer "${clave}" de localStorage:`, error);
    return valorPorDefecto;
  }
}

export function guardarEnLocalStorage(clave, valor) {
  try {
    window.localStorage.setItem(clave, JSON.stringify(valor));
  } catch (error) {
    console.error(`Error al guardar "${clave}" en localStorage:`, error);
  }
}

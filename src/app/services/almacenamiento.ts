/** Almacenamiento local de práctica: no apto para información sensible. */
export function leerLista<T>(clave: string, respaldo: T[]): T[] {
  try {
    const texto = localStorage.getItem(clave);
    if (!texto) return respaldo;
    const valor: unknown = JSON.parse(texto);
    return Array.isArray(valor) ? valor as T[] : respaldo;
  } catch { return respaldo; }
}
/** Guarda una lista de objetos simulados en este navegador. */
export function guardarLista<T>(clave: string, lista: T[]): void {
  localStorage.setItem(clave, JSON.stringify(lista));
}

import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Comprueba las cuatro reglas de seguridad indicadas en el proyecto.
 * @param clave Contraseña de prueba (nunca se almacena).
 * @returns true solo si cumple largo, mayúscula, número y símbolo.
 * @example cumpleClave('Cliente123!') // true
 */
export function cumpleClave(clave: string): boolean {
  return clave.length >= 6 && clave.length <= 18 &&
    /[A-ZÁÉÍÓÚÜÑ]/.test(clave) && /\d/.test(clave) && /[^\p{L}\d\s]/u.test(clave);
}
/**
 * Calcula la edad sin aproximarla mediante días o años decimales.
 * @param fechaNacimiento Fecha en formato AAAA-MM-DD.
 * @param hoy Fecha actual, inyectable para pruebas.
 * @returns Edad cumplida, o -1 para fechas inválidas.
 */
export function calcularEdad(fechaNacimiento: string, hoy = new Date()): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fechaNacimiento)) return -1;
  const [anio, mes, dia] = fechaNacimiento.split('-').map(Number);
  const nacimiento = new Date(anio, mes - 1, dia);
  if (nacimiento.getFullYear() !== anio || nacimiento.getMonth() !== mes - 1 || nacimiento.getDate() !== dia || nacimiento > hoy) return -1;
  let edad = hoy.getFullYear() - anio;
  if (hoy.getMonth() + 1 < mes || (hoy.getMonth() + 1 === mes && hoy.getDate() < dia)) edad--;
  return edad;
}
/** Validador de la edad mínima de 13 años de la Semana 5. */
export const edadMinima13: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  if (!control.value) return null;
  const edad = calcularEdad(String(control.value));
  return edad >= 13 && edad <= 120 ? null : { edadMinima: true };
};
/** Validador de contraseña de seis a dieciocho caracteres con mayúscula, número y símbolo. */
export const claveSegura: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  if (!control.value) return null;
  return cumpleClave(String(control.value)) ? null : { claveSegura: true };
};
/** Valida que clave y repetir sean iguales en el FormGroup de registro. */
export const clavesCoinciden: ValidatorFn = (grupo: AbstractControl): ValidationErrors | null => {
  const clave = grupo.get('clave')?.value;
  const repetir = grupo.get('repetir')?.value;
  return clave && repetir && clave !== repetir ? { clavesDistintas: true } : null;
};
/**
 * Valida existencia de stock suficiente para una compra.
 * @param stock Unidades disponibles.
 * @param cantidad Unidades solicitadas.
 * @returns true si la compra es posible.
 */
export function tieneStock(stock: number, cantidad: number): boolean {
  return Number.isInteger(stock) && Number.isInteger(cantidad) && cantidad > 0 && stock >= cantidad;
}
/**
 * Calcula el total a partir de los ítems ficticios del carrito.
 * @param items Lista de artículos con precio y cantidad.
 * @returns Total en pesos chilenos.
 */
export function calcularTotal(items: { precio: number; cantidad: number }[]): number {
  return items.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
}

import { Injectable, signal } from '@angular/core';
import { Rol, Sesion } from '../models/tienda.model';
/** Las contraseñas son cuentas visibles de DEMOSTRACIÓN. No usarlas en producción. */
const CUENTAS: Record<string, { clave: string; nombre: string; rol: Rol }> = {
  'cliente@pandiwi.demo': { clave:'Cliente123!', nombre:'Camila Cliente', rol:'cliente' },
  'admin@pandiwi.demo': { clave:'Admin123!', nombre:'Alex Administrador', rol:'administrador' }
};
const CLAVE = 'pandiwi_angular_sesion_s6';
/** Servicio de navegación por roles, solo para un prototipo FrontEnd local. */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly estado = signal<Sesion | null>(this.leerSesion());
  readonly sesion = this.estado.asReadonly();
  /** Obtiene la sesión ficticia de esta pestaña. */
  private leerSesion(): Sesion | null {
    try {
      const texto = sessionStorage.getItem(CLAVE);
      if (!texto) return null;
      const s: Sesion = JSON.parse(texto);
      return s && ['cliente', 'administrador'].includes(s.rol) && typeof s.correo === 'string' ? s : null;
    } catch { return null; }
  }
  /** Inicia una sesión de demostración sin consultar servidor. */
  ingresar(correo: string, clave: string): boolean {
    const email = correo.trim().toLowerCase(); const cuenta = CUENTAS[email];
    if (!cuenta || cuenta.clave !== clave) return false;
    const sesion: Sesion = { nombre: cuenta.nombre, correo: email, rol: cuenta.rol };
    sessionStorage.setItem(CLAVE, JSON.stringify(sesion)); this.estado.set(sesion);
    return true;
  }
  /** Cierra la sesión de esta pestaña. */
  salir(): void { sessionStorage.removeItem(CLAVE); this.estado.set(null); }
  /** Indica si la cuenta posee el rol exigido. */
  tieneRol(rol: Rol): boolean { return this.estado()?.rol === rol; }
  /** Obtiene la ficha local del perfil sin modificar las cuentas de acceso. */
  obtenerPerfil(): {nombre: string; correo: string; direccion: string} {
    const s = this.estado();
    if (!s) return {nombre:'', correo:'', direccion:''};
    try {
      const previo = JSON.parse(localStorage.getItem('pandiwi_angular_perfil_'+s.rol) || '{}');
      return {nombre:s.nombre,correo:s.correo,direccion:'',...previo};
    } catch { return {nombre:s.nombre,correo:s.correo,direccion:''}; }
  }
  /** Guarda solo nombre, correo de contacto y dirección ficticios. */
  guardarPerfil(datos: {nombre:string;correo:string;direccion:string}): void {
    const s = this.estado(); if (!s) throw new Error('Debes iniciar sesión.');
    localStorage.setItem('pandiwi_angular_perfil_'+s.rol, JSON.stringify(datos));
  }
}

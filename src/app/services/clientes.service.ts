import { Injectable, signal } from '@angular/core';
import { Cliente } from '../models/tienda.model';
import { leerLista, guardarLista } from './almacenamiento';
const CLAVE = 'pandiwi_angular_clientes_s6';
/** Mantiene fichas de clientes ficticios, sin contraseñas ni datos sensibles reales. */
@Injectable({ providedIn: 'root' })
export class ClientesService {
  private readonly estado = signal<Cliente[]>(leerLista<Cliente>(CLAVE, []));
  readonly clientes = this.estado.asReadonly();
  /** Registra o modifica una ficha ficticia, evitando correos repetidos. */
  guardar(datos: Cliente): void {
    const copia = [...this.estado()];
    if (copia.some(u => u.correo.toLowerCase() === datos.correo.toLowerCase() && u.id !== datos.id)) throw new Error('El correo ya existe.');
    const nuevo = { ...datos, id: datos.id || Date.now() };
    const idx = copia.findIndex(u => u.id === nuevo.id);
    if (idx >= 0) copia[idx] = nuevo; else copia.push(nuevo);
    guardarLista(CLAVE, copia); this.estado.set(copia);
  }
  /** Alterna el estado activo/inactivo de una ficha. */
  alternar(id: number): void {
    const copia = this.estado().map(u => u.id === id ? { ...u, estado: u.estado === 'Activo' ? 'Inactivo' as const : 'Activo' as const } : u);
    guardarLista(CLAVE, copia); this.estado.set(copia);
  }
  /** Elimina una ficha ficticia. */
  eliminar(id: number): void {
    const copia = this.estado().filter(u => u.id !== id);
    guardarLista(CLAVE, copia); this.estado.set(copia);
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, firstValueFrom, tap, catchError, throwError, finalize } from 'rxjs';
import { Producto } from '../models/tienda.model';
import { tieneStock } from '../utils/validadores';

/** Productos semilla heredados de Pandiwi 3D, Sumativa 1 (solo ejemplos ficticios). */
export const PRODUCTOS_INICIALES: Producto[] = [
  { id:1, nombre:'Dragón articulado', categoria:'figuras', precio:9900, descripcion:'Figura flexible de fantasía con movimiento en sus articulaciones.', imagen:'/img/dragon.svg', stock:12, etiqueta:'Favorito' },
  { id:2, nombre:'Astronauta espacial', categoria:'figuras', precio:12900, descripcion:'Figura decorativa de astronauta para escritorios y estanterías.', imagen:'/img/astronauta.svg', stock:8, etiqueta:'Nuevo' },
  { id:3, nombre:'Llavero corazón', categoria:'llaveros', precio:3500, descripcion:'Llavero con diseño de corazón, ideal para personalizar.', imagen:'/img/corazon.svg', stock:25, etiqueta:'Personalizable' },
  { id:4, nombre:'Llavero control gamer', categoria:'llaveros', precio:3900, descripcion:'Accesorio de temática gamer para mochila o llaves.', imagen:'/img/control.svg', stock:18, etiqueta:'Popular' },
  { id:5, nombre:'Soporte de audífonos', categoria:'accesorios', precio:11900, descripcion:'Soporte práctico para organizar un escritorio de juego o trabajo.', imagen:'/img/audifonos.svg', stock:10, etiqueta:'Funcional' },
  { id:6, nombre:'Porta lápices geométrico', categoria:'accesorios', precio:6500, descripcion:'Organizador de escritorio con formas modernas.', imagen:'/img/lapices.svg', stock:16, etiqueta:'Diseño' },
  { id:7, nombre:'Maceta mini', categoria:'decoracion', precio:5900, descripcion:'Pequeña maceta decorativa para una planta artificial.', imagen:'/img/maceta.svg', stock:22, etiqueta:'Decoración' },
  { id:8, nombre:'Luna luminosa', categoria:'decoracion', precio:14900, descripcion:'Pieza decorativa con textura lunar. No incluye iluminación real.', imagen:'/img/luna.svg', stock:7, etiqueta:'Destacado' },
];
/** URL relativa: proxy Angular en desarrollo y NGINX en Docker. */
export const API_PRODUCTOS = '/api/productos';

/**
 * Servicio CRUD de productos conectado a JSON Server (Sumativa 3).
 * GET obtiene la colección; POST crea; PUT modifica; DELETE elimina.
 * @description Los productos residen en data/db.json, no en localStorage.
 */
@Injectable({ providedIn: 'root' })
export class CatalogoService {
  private readonly http = inject(HttpClient);
  private readonly estado = signal<Producto[]>([]);
  readonly productos = this.estado.asReadonly();
  readonly cargando = signal(true);
  readonly error = signal('');

  constructor() {
    this.refrescar().subscribe({ error: () => {} });
  }

  /** GET /api/productos: actualiza la lista visible de productos. */
  refrescar(): Observable<Producto[]> {
    this.cargando.set(true);
    this.error.set('');
    return this.http.get<Producto[]>(API_PRODUCTOS).pipe(
      tap(productos => this.estado.set(productos)),
      catchError(() => {
        const mensaje = 'No se pudo conectar con JSON Server. Ejecuta npm run api y recarga.';
        this.error.set(mensaje);
        return throwError(() => new Error(mensaje));
      }),
      finalize(() => this.cargando.set(false))
    );
  }

  /** Busca un producto en la última colección entregada por el servidor. */
  buscar(id: number): Producto | undefined {
    return this.estado().find(p => Number(p.id) === id);
  }

  /**
   * POST para crear (id=0), PUT para actualizar (id existente).
   * @param datos Producto validado mediante formulario reactivo.
   * @returns Observable con la respuesta de la API.
   */
  guardar(datos: Producto): Observable<Producto> {
    if (datos.nombre.trim().length < 2 || !datos.descripcion.trim() ||
        !Number.isInteger(datos.precio) || datos.precio < 100 ||
        !Number.isInteger(datos.stock) || datos.stock < 0) {
      throw new Error('Producto inválido: revisa nombre, descripción, precio y stock.');
    }
    if (datos.id) {
      const { id, ...contenido } = datos;
      return this.http.put<Producto>(`${API_PRODUCTOS}/${id}`, { id, ...contenido }).pipe(
        tap(actualizado => this.estado.update(lista =>
          lista.map(p => Number(p.id) === id ? actualizado : p)))
      );
    }
    const { id: _id, ...nuevo } = datos;
    return this.http.post<Producto>(API_PRODUCTOS, nuevo).pipe(
      tap(creado => this.estado.update(lista => [...lista, creado]))
    );
  }

  /** DELETE /api/productos/:id, con actualización reactiva de la interfaz. */
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${API_PRODUCTOS}/${id}`).pipe(
      tap(() => this.estado.update(lista => lista.filter(p => Number(p.id) !== id)))
    );
  }

  /**
   * PUT de inventario: consulta primero el stock actualizado del servidor.
   * En esta demostración no hay pagos reales ni concurrencia transaccional.
   */
  async descontar(items: { id: number; cantidad: number }[]): Promise<void> {
    const productos = await firstValueFrom(this.http.get<Producto[]>(API_PRODUCTOS));
    const cambios: Producto[] = [];
    for (const item of items) {
      const producto = productos.find(p => Number(p.id) === item.id);
      if (!producto || !tieneStock(producto.stock, item.cantidad)) {
        throw new Error('Stock insuficiente en el servidor. Actualiza el carrito.');
      }
      cambios.push({ ...producto, stock: producto.stock - item.cantidad });
    }
    for (const producto of cambios) {
      await firstValueFrom(this.http.put<Producto>(`${API_PRODUCTOS}/${producto.id}`, producto));
    }
    await firstValueFrom(this.refrescar());
  }

  /**
   * Restaura los artículos semilla mediante DELETE y POST sobre la API.
   * Esta operación es solo para reiniciar la demostración del curso.
   */
  async restaurar(): Promise<void> {
    const actuales = await firstValueFrom(this.http.get<Producto[]>(API_PRODUCTOS));
    for (const producto of actuales) {
      await firstValueFrom(this.http.delete(`${API_PRODUCTOS}/${producto.id}`));
    }
    for (const producto of PRODUCTOS_INICIALES) {
      await firstValueFrom(this.http.post<Producto>(API_PRODUCTOS, producto));
    }
    await firstValueFrom(this.refrescar());
  }
}

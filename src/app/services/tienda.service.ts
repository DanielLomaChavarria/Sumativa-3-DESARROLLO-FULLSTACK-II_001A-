import { Injectable, computed, inject, signal } from '@angular/core';
import { EstadoPedido, ItemCarrito, Pedido, Producto, Sesion } from '../models/tienda.model';
import { CatalogoService } from './catalogo.service';
import { calcularTotal, tieneStock } from '../utils/validadores';
import { guardarLista, leerLista } from './almacenamiento';
const CLAVE_PEDIDOS = 'pandiwi_angular_pedidos_s6';
const CLAVE_CARRITO = 'pandiwi_angular_carrito_s6';
/**
 * Carrito y pedidos simulados sin backend ni pasarela de pago.
 * @description Solo tiene fines educativos y se conserva en el navegador.
 */
@Injectable({ providedIn:'root' })
export class TiendaService {
  private readonly catalogo = inject(CatalogoService);
  private readonly carritoEstado = signal<ItemCarrito[]>(leerLista<ItemCarrito>(CLAVE_CARRITO, []));
  readonly carrito = this.carritoEstado.asReadonly();
  private readonly pedidosEstado = signal<Pedido[]>(leerLista<Pedido>(CLAVE_PEDIDOS, []));
  readonly pedidos = this.pedidosEstado.asReadonly();
  readonly total = computed(() => calcularTotal(this.carritoEstado()));
  readonly unidades = computed(() => this.carritoEstado().reduce((a,b) => a+b.cantidad, 0));
  /** Añade una unidad del producto comprobando disponibilidad. */
  agregar(producto: Producto): void {
    const actual = this.carritoEstado();
    const cantidad = (actual.find(i => i.id === producto.id)?.cantidad || 0) + 1;
    if (!tieneStock(producto.stock, cantidad)) throw new Error('No quedan unidades suficientes.');
    const copia = actual.some(i => i.id === producto.id)
      ? actual.map(i => i.id === producto.id ? {...i, cantidad} : i)
      : [...actual, {id:producto.id, nombre:producto.nombre, precio:producto.precio, cantidad:1}];
    guardarLista(CLAVE_CARRITO, copia); this.carritoEstado.set(copia);
  }
  /** Quita una línea del carrito. */
  quitar(id: number): void {
    const copia = this.carritoEstado().filter(i => i.id !== id);
    guardarLista(CLAVE_CARRITO, copia); this.carritoEstado.set(copia);
  }
  /** Cambia la cantidad de un artículo, validando stock disponible. */
  cambiarCantidad(id: number, cantidad: number): void {
    const producto = this.catalogo.buscar(id);
    if (!producto || !tieneStock(producto.stock, cantidad)) throw new Error('Cantidad o stock inválidos.');
    const copia = this.carritoEstado().map(i => i.id === id ? {...i, cantidad, precio:producto.precio} : i);
    guardarLista(CLAVE_CARRITO, copia); this.carritoEstado.set(copia);
  }
  /**
   * Confirma una compra académica; registra pedido y descuenta inventario.
   * @param sesion Cliente ficticio que realiza la compra.
   * @returns Número de pedido generado localmente.
   */
  async confirmar(sesion: Sesion): Promise<number> {
    if (sesion.rol !== 'cliente') throw new Error('Solo los clientes realizan compras simuladas.');
    const items = this.carritoEstado().map(item => {
      const producto = this.catalogo.buscar(item.id);
      if (!producto || !tieneStock(producto.stock, item.cantidad)) throw new Error('Revisa el stock antes de confirmar.');
      return {...item, nombre:producto.nombre, precio:producto.precio};
    });
    if (!items.length) throw new Error('El carrito está vacío.');
    const pedido: Pedido = {
      id: Date.now(), correo:sesion.correo, fecha:new Date().toISOString(), items,
      total:calcularTotal(items), estado:'Recibido'
    };
    const nuevos = [...this.pedidosEstado(),pedido];
    await this.catalogo.descontar(items);
    guardarLista(CLAVE_PEDIDOS,nuevos); this.pedidosEstado.set(nuevos);
    guardarLista(CLAVE_CARRITO,[]); this.carritoEstado.set([]);
    return pedido.id;
  }
  /** Actualiza el seguimiento de un pedido simulado. */
  actualizarEstado(id:number, estado: EstadoPedido): void {
    const copia = this.pedidosEstado().map(p => p.id === id ? {...p,estado} : p);
    guardarLista(CLAVE_PEDIDOS,copia); this.pedidosEstado.set(copia);
  }
}

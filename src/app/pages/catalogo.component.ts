import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TarjetaProductoComponent } from '../components/tarjeta-producto.component';
import { CatalogoService } from '../services/catalogo.service';
import { TiendaService } from '../services/tienda.service';
import { AuthService } from '../services/auth.service';
import { Categoria, Producto } from '../models/tienda.model';

/**
 * Portada y catálogo de Pandiwi 3D, basado en la tienda desarrollada en la Semana 3.
 * @description Muestra filtrado con ngModel, tarjetas reutilizables, carrito y compra ficticia.
 */
@Component({
  selector: 'app-catalogo', standalone: true,
  imports: [NgIf, NgFor, FormsModule, CurrencyPipe, RouterLink, TarjetaProductoComponent],
  templateUrl: './catalogo.component.html'
})
export class CatalogoComponent {
  readonly catalogo = inject(CatalogoService);
  readonly tienda = inject(TiendaService);
  readonly auth = inject(AuthService);
  readonly categorias: { id: Categoria | 'todas'; nombre: string }[] = [
    { id: 'todas', nombre: 'Todos' }, { id: 'figuras', nombre: 'Figuras' },
    { id: 'llaveros', nombre: 'Llaveros' }, { id: 'accesorios', nombre: 'Accesorios' },
    { id: 'decoracion', nombre: 'Decoración' }
  ];
  readonly categoriaSeleccionada = signal<Categoria | 'todas'>('todas');
  readonly busqueda = signal('');
  readonly mensaje = signal('');
  readonly productosVisibles = computed(() => {
    const consulta = this.busqueda().trim().toLocaleLowerCase('es');
    return this.catalogo.productos().filter(p =>
      (this.categoriaSeleccionada() === 'todas' || p.categoria === this.categoriaSeleccionada()) &&
      (!consulta || `${p.nombre} ${p.descripcion} ${p.categoria}`.toLocaleLowerCase('es').includes(consulta))
    );
  });

  /** Añade el producto al carrito con comprobación de stock. */
  agregar(producto: Producto): void {
    try { this.tienda.agregar(producto); this.mensaje.set(`${producto.nombre} agregado al carrito.`); }
    catch (e) { this.mensaje.set((e as Error).message); }
  }
  /** Cambia la cantidad de un producto y evita cantidades inválidas. */
  cambiarCantidad(id: number, cantidad: number): void {
    try { this.tienda.cambiarCantidad(id, cantidad); this.mensaje.set('Carrito actualizado.'); }
    catch (e) { this.mensaje.set((e as Error).message); }
  }
  /** Confirma un pedido simulado, solo cuando existe una sesión de cliente. */
  async comprar(): Promise<void> {
    const sesion = this.auth.sesion();
    if (!sesion || sesion.rol !== 'cliente') {
      this.mensaje.set('Inicia sesión como cliente para confirmar tu compra ficticia.'); return;
    }
    try { const id = await this.tienda.confirmar(sesion); this.mensaje.set(`¡Compra simulada #${id} confirmada! Consulta Mis compras.`); }
    catch (e) { this.mensaje.set((e as Error).message); }
  }
}

import { CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { TiendaService } from '../services/tienda.service';

/**
 * Página independiente para consultar y gestionar el carrito.
 * @description Permite modificar cantidades, quitar productos y confirmar pedidos ficticios.
 * No procesa pagos reales ni requiere un backend.
 */
@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [NgIf, NgFor, CurrencyPipe, FormsModule, RouterLink],
  templateUrl: './carrito.component.html'
})
export class CarritoComponent {
  readonly tienda = inject(TiendaService);
  readonly auth = inject(AuthService);
  readonly mensaje = signal('');

  /**
   * Actualiza la cantidad de un producto validando el stock disponible.
   * @param id Identificador del producto.
   * @param cantidad Nueva cantidad solicitada.
   */
  cambiarCantidad(id: number, cantidad: number): void {
    try {
      this.tienda.cambiarCantidad(id, cantidad);
      this.mensaje.set('Cantidad actualizada correctamente.');
    } catch (error) {
      this.mensaje.set((error as Error).message);
    }
  }

  /**
   * Retira un producto del carrito y actualiza el total automáticamente.
   * @param id Identificador del producto a quitar.
   */
  quitar(id: number): void {
    this.tienda.quitar(id);
    this.mensaje.set('Producto retirado del carrito.');
  }

  /**
   * Confirma una compra ficticia únicamente si ha iniciado sesión un cliente.
   */
  async comprar(): Promise<void> {
    const sesion = this.auth.sesion();
    if (!sesion || sesion.rol !== 'cliente') {
      this.mensaje.set('Debes iniciar sesión como cliente para confirmar tu compra.');
      return;
    }
    try {
      const id = await this.tienda.confirmar(sesion);
      this.mensaje.set(`¡Compra simulada #${id} confirmada! Puedes verla en Mis compras.`);
    } catch (error) {
      this.mensaje.set((error as Error).message);
    }
  }
}

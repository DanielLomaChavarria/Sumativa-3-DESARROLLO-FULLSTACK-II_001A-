import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, NgIf } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogoService } from '../services/catalogo.service';
import { TiendaService } from '../services/tienda.service';
/** Detalle dinámico único para todos los productos; datos recibidos desde la ruta. */
@Component({selector:'app-detalle',standalone:true,imports:[NgIf,CurrencyPipe,RouterLink],templateUrl:'./detalle.component.html'})
export class DetalleComponent {
  private readonly ruta = inject(ActivatedRoute);
  private readonly catalogo = inject(CatalogoService);
  private readonly tienda = inject(TiendaService);
  readonly producto = computed(() => this.catalogo.buscar(Number(this.ruta.snapshot.paramMap.get('id'))));
  readonly mensaje = signal('');
  /** Agrega un artículo desde su pantalla de detalle. */
  agregar():void {
    const producto = this.producto();
    if (!producto) return;
    try { this.tienda.agregar(producto); this.mensaje.set('Producto agregado al carrito.'); }
    catch (e) { this.mensaje.set((e as Error).message); }
  }
}

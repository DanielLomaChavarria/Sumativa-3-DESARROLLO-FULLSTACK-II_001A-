import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CurrencyPipe, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Producto } from '../models/tienda.model';
/** Tarjeta reutilizable que recibe datos del padre y emite el evento agregar. */
@Component({
  selector:'app-tarjeta-producto',standalone:true,
  imports:[CurrencyPipe,NgIf,RouterLink],
  template:`
  <article class="tarjeta-producto h-100 d-flex flex-column">
    <div class="producto-imagen">
      <span class="etiqueta-producto" *ngIf="producto.etiqueta">{{producto.etiqueta}}</span>
      <img [src]="producto.imagen" [alt]="producto.nombre">
    </div>
    <div class="producto-info d-flex flex-column flex-grow-1">
      <span class="producto-categoria text-uppercase">{{producto.categoria}}</span>
      <h3>{{producto.nombre}}</h3>
      <p>{{producto.descripcion}}</p>
      <div class="d-flex justify-content-between align-items-center mb-3 mt-auto">
        <strong>{{producto.precio | currency:'CLP':'symbol-narrow':'1.0-0':'es-CL'}}</strong>
        <span class="stock">{{producto.stock}} disponibles</span>
      </div>
      <button type="button" class="btn btn-primario w-100 mb-2" [disabled]="producto.stock===0" (click)="agregar.emit(producto)">Agregar al carrito +</button>
      <a [routerLink]="['/producto',producto.id]" class="btn btn-detalle">Ver detalles</a>
    </div>
  </article>`
})
export class TarjetaProductoComponent {
  /** El componente padre envía un producto de TypeScript. */
  @Input({required:true}) producto!: Producto;
  /** El componente hijo comunica al padre la selección del cliente. */
  @Output() agregar = new EventEmitter<Producto>();
}

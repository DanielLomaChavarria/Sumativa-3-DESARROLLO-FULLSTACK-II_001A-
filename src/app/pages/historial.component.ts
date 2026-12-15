import { Component, computed, inject } from '@angular/core';
import { CurrencyPipe, DatePipe, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { TiendaService } from '../services/tienda.service';
/** Muestra pedidos de demostración asociados al correo de la cuenta cliente activa. */
@Component({selector:'app-historial',standalone:true,imports:[NgIf,NgFor,CurrencyPipe,DatePipe,RouterLink],templateUrl:'./historial.component.html'})
export class HistorialComponent {
  readonly tienda=inject(TiendaService);
  private readonly auth=inject(AuthService);
  readonly pedidos=computed(()=>this.tienda.pedidos().filter(p=>p.correo===this.auth.sesion()?.correo));
}

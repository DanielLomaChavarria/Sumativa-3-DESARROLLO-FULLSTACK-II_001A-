import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';
import { AuthService } from './services/auth.service';
import { TiendaService } from './services/tienda.service';
/**
 * Componente raíz: barra de navegación por rol, menú y pie de página compartidos.
 * @description Incluye el router-outlet que recibe las páginas Angular.
 */
@Component({
  selector:'app-root',standalone:true,
  imports:[RouterOutlet,RouterLink,RouterLinkActive,NgIf],
  templateUrl:'./app.component.html'
})
export class AppComponent {
  readonly auth = inject(AuthService);
  readonly tienda = inject(TiendaService);
  private readonly router = inject(Router);
  /** Cierra la cuenta ficticia y regresa a la página de inicio. */
  salir():void { this.auth.salir(); this.router.navigateByUrl('/'); }
}

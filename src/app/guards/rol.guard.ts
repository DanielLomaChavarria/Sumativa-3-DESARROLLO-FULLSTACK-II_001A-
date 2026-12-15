import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Rol } from '../models/tienda.model';
/**
 * Protege la navegación de demostración según el rol indicado en la ruta.
 * @returns true si el visitante puede entrar; en caso contrario redirige a login.
 */
export const rolGuard: CanActivateFn = ruta => {
  const auth = inject(AuthService); const router = inject(Router);
  const sesion = auth.sesion();
  const rol = ruta.data['rol'] as Rol | undefined;
  if (!sesion || (rol && sesion.rol !== rol)) return router.createUrlTree(['/login']);
  return true;
};

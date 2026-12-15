import { Routes } from '@angular/router';
import { rolGuard } from './guards/rol.guard';
import { CatalogoComponent } from './pages/catalogo.component';
import { FuentesJsonComponent } from './pages/fuentes-json.component';
import { DetalleComponent } from './pages/detalle.component';
import { CarritoComponent } from './pages/carrito.component';
import { LoginComponent } from './pages/login.component';
import { RegistroComponent } from './pages/registro.component';
import { RecuperarComponent } from './pages/recuperar.component';
import { PerfilComponent } from './pages/perfil.component';
import { HistorialComponent } from './pages/historial.component';
import { AdministradorComponent } from './pages/administrador.component';
/** Rutas y privilegios de las pantallas exigidas en la Sumativa 2. */
export const rutas: Routes = [
  {path:'', component:CatalogoComponent, title:'Catálogo | Pandiwi 3D'},
  {path:'fuentes-json', component:FuentesJsonComponent, title:'JSON y REST | Pandiwi 3D'},
  {path:'carrito', component:CarritoComponent, title:'Mi carrito | Pandiwi 3D'},
  {path:'producto/:id', component:DetalleComponent, title:'Detalle | Pandiwi 3D'},
  {path:'login', component:LoginComponent, title:'Ingresar | Pandiwi 3D'},
  {path:'registro', component:RegistroComponent, title:'Registro | Pandiwi 3D'},
  {path:'recuperar', component:RecuperarComponent, title:'Recuperación | Pandiwi 3D'},
  {path:'perfil', component:PerfilComponent, canActivate:[rolGuard], title:'Mi perfil | Pandiwi 3D'},
  {path:'historial', component:HistorialComponent,canActivate:[rolGuard],data:{rol:'cliente'},title:'Historial | Pandiwi 3D'},
  {path:'administrador', component:AdministradorComponent,canActivate:[rolGuard],data:{rol:'administrador'},title:'Administrador | Pandiwi 3D'},
  {path:'**', redirectTo:''}
];

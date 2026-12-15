# Documentación técnica (JSDoc + Compodoc)

La arquitectura es de componentes Angular standalone y servicios singleton `providedIn: 'root'`.

| Elemento | Ruta | Propósito |
|---|---|---|
| Modelos | `src/app/models/tienda.model.ts` | Producto, Cliente, Pedido, ItemCarrito y Sesion |
| AppComponent | `src/app/app.component.ts` | Menú por rol, pie y router-outlet |
| TarjetaProductoComponent | `src/app/components/tarjeta-producto.component.ts` | Componente hijo con `@Input()` y `@Output()` |
| CatalogoComponent | `src/app/pages/catalogo.component.ts` | Filtros, listado, carrito y compra ficticia |
| DetalleComponent | `src/app/pages/detalle.component.ts` | Detalle dinámico mediante id de ruta |
| RegistroComponent | `src/app/pages/registro.component.ts` | Formulario reactivo con validaciones |
| AdministradorComponent | `src/app/pages/administrador.component.ts` | CRUD de productos y clientes; estados de pedidos |
| AuthService | `src/app/services/auth.service.ts` | Roles de demostración; perfil y sesión |
| CatalogoService | `src/app/services/catalogo.service.ts` | Catálogo e inventario |
| TiendaService | `src/app/services/tienda.service.ts` | Carrito, descuentos y pedidos |
| ClientesService | `src/app/services/clientes.service.ts` | Fichas ficticias |
| Validadores | `src/app/utils/validadores.ts` | Contraseña, edad, coincidencia y cálculo de totales |

JSDoc distingue `/** descripción */`, `@param`, `@returns` y `@example`. Esos comentarios ayudan a generar la documentación navegable.

Comandos:

```powershell
npm install
npm run docs:build
npm run docs:serve
```

La documentación estará en `documentation/` y se consulta en http://localhost:8080/. Comprueba en Compodoc las secciones Components, Injectables y Interfaces.

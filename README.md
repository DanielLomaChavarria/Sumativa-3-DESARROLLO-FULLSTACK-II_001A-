# Pandiwi 3D · Desarrollo Full Stack II · Sumativa 3 (Semana 8)

Continuación de la tienda Pandiwi 3D Angular de la Sumativa 2.

**Tecnologías:** Angular 21, TypeScript, Bootstrap 5, HttpClient, JSON Server, Docker Compose y NGINX.

## Opción A — Ejecutar en Windows con VS Code

Abrir esta carpeta (contiene `package.json`) y ejecutar:

```powershell
npm install
```

**Terminal 1 — API REST:**

```powershell
npm run api
```

Comprobar en `http://127.0.0.1:3000/productos` que aparezca el JSON. Mantener terminal abierta.

**Terminal 2 — Angular:**

```powershell
npm start
```

Abrir `http://localhost:4200/`. El proxy de Angular traduce `/api/productos` hacia JSON Server en el puerto 3000.

**Pruebas y documentación:**

```powershell
npm run build
npm run test:ci
npm run docs:build
npm run docs:serve
```

`docs:serve` permite consultar Compodoc en `http://localhost:8080/` solo cuando Docker no esté utilizando dicho puerto. **Si Docker está ejecutándose en 8080, utiliza `npm run docs:serve:8090` y entra a `http://localhost:8090/`.**

## Opción B — Docker Desktop + Docker Compose

1. Iniciar Docker Desktop y comprobar que está activo (motor Linux).
2. Abrir PowerShell dentro de este proyecto:

```powershell
docker compose config
docker compose up -d --build
docker compose ps
```

3. Visitar:

- **Angular:** `http://localhost:8080/`
- **API REST:** `http://localhost:8080/api/productos`
- **Página que compara fuentes:** `http://localhost:8080/fuentes-json`

Los dos contenedores son `web` (NGINX/Angular) y `api` (JSON Server). `./data/db.json` está montado en el contenedor API mediante bind mount, por lo que persiste aunque se destruya el contenedor.

```powershell
docker compose logs --tail=100
docker compose down
```

**Importante:** esta instalación de Docker Compose es LOCAL. No equivale a un despliegue público en Cloud. La pauta oficial habla de Cloud; el docente indicó que para la práctica de esta semana se puede usar Docker Desktop/Compose local, pero conviene confirmar la aceptación para la evaluación final.

## CRUD del catálogo

| Operación | Solicitud | Dónde probarla |
|---|---|---|
| GET | `/api/productos` | catálogo, JSON/API REST o navegador |
| POST | `/api/productos` | administrador: agregar producto |
| PUT | `/api/productos/:id` | administrador: editar y guardar |
| DELETE | `/api/productos/:id` | administrador: eliminar |

En Docker, `nginx.conf` elimina el prefijo `/api/` y reenvía la solicitud al servicio `api:3000`. En desarrollo el mismo trabajo lo hace `proxy.conf.json`.

**Prueba recomendada:** inicia sesión como `admin@pandiwi.demo` / `Admin123!`, agrega una figura nueva, edita su precio, visita el catálogo y elimínala. Luego inspecciona el archivo `data/db.json`: debe reflejar los cambios. Puedes comprobar los métodos HTTP con F12 → Network → Fetch/XHR, o importar `postman/Pandiwi3D-REST.postman_collection.json`.

## Semana 7: JSON estático

`public/data/productos-semana7.json` es un archivo de solo lectura consumido mediante `DatosJsonService`. La pantalla `/fuentes-json` lo compara con la colección de la API, que **sí** admite escrituras. Un `GET` de JSON no equivale a disponer de un backend REST completo.

## Elementos heredados de Semana 6

Continúan el catálogo responsivo, carrito, registro y login ficticios, roles, perfil, historial, validaciones, seis pruebas de utilidades, y documentación. Se agregaron **cuatro pruebas HTTP** de GET/POST/PUT/DELETE en `catalogo.service.spec.ts`.

**Alcance:** clientes, autenticación y pedidos ficticios permanecen en el navegador. El CRUD del catálogo y los descuentos de stock por compra se comunican con la API REST. No existen pagos reales, autorización de servidor ni datos personales auténticos. **JSON Server no es seguro para exponerlo como servicio público sin protección.**

## GitHub, Trello, Kaltura y entrega

- Subir el repositorio de esta **Sumativa 3**, sin `node_modules`, `.angular`, `dist` ni carpetas generadas.
- Registrar tareas y pruebas en Trello.
- Grabar en Kaltura Docker Compose, las URLs, el CRUD desde la interfaz y los métodos en Network, `data/db.json`, pruebas y Compodoc.
- Entregar este código fuente en un ZIP y colocar los tres enlaces en AVA.

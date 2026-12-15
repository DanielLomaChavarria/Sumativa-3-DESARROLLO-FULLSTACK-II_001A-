# Guion breve de demostración Kaltura — Sumativa 3

1. Presentar Pandiwi 3D y mostrar que se continúa la Sumativa 2 de Angular.
2. Abrir Docker Desktop, mostrar `docker compose ps` y explicar servicios `web` y `api`.
3. Abrir `http://localhost:8080/` y `http://localhost:8080/api/productos`.
4. Mostrar la pestaña **JSON / API REST**: dos fuentes, una estática y otra desde JSON Server.
5. Iniciar sesión con el administrador de demostración y mostrar:
   - GET: cargar productos.
   - POST: crear un producto de prueba.
   - PUT: editar nombre, precio o stock.
   - DELETE: eliminar ese producto.
6. Abrir Chrome F12 → Network → Fetch/XHR; mostrar métodos y códigos HTTP, o emplear Postman.
7. Abrir `data/db.json` y comprobar persistencia; reiniciar contenedores y verificar que se conserva el registro de prueba (antes de eliminarlo).
8. Mostrar carrito, compra ficticia, perfil, registro y dos roles.
9. En terminal ejecutar `npm run test:ci` y enseñar resultados reales; Compodoc con `npm run docs:build` y `npm run docs:serve:8090` y abrir `http://localhost:8090/` mientras Docker usa 8080.
10. Mostrar enlaces GitHub y Trello, cerrar con conclusión.

**Importante:** Docker local ≠ Cloud público. No afirmar despliegue público si no existe URL pública operativa.

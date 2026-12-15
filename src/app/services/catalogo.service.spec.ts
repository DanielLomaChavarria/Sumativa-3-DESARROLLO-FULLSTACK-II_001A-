import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { API_PRODUCTOS, CatalogoService } from './catalogo.service';
import { Producto } from '../models/tienda.model';

/** Pruebas HTTP de GET, POST, PUT y DELETE de la Sumativa 3. */
describe('CatalogoService - REST HTTP', () => {
  let catalogo: CatalogoService;
  let http: HttpTestingController;
  const item: Producto = {
    id: 1, nombre: 'Figura de prueba', categoria: 'figuras', precio: 1000,
    descripcion: 'Figura impresa en 3D', imagen: '/img/dragon.svg', stock: 3, etiqueta: 'Demo'
  };

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
    catalogo = TestBed.inject(CatalogoService);
    // La carga inicial GET ocurre en el constructor del servicio.
    http.expectOne(API_PRODUCTOS).flush([item]);
  });
  afterEach(() => http.verify());

  it('GET carga datos desde JSON Server', () => {
    catalogo.refrescar().subscribe(lista => expect(lista.length).toBe(2));
    const request = http.expectOne(API_PRODUCTOS);
    expect(request.request.method).toBe('GET');
    request.flush([item, { ...item, id: 2 }]);
    expect(catalogo.productos().length).toBe(2);
  });

  it('POST crea un producto nuevo', () => {
    catalogo.guardar({ ...item, id: 0 }).subscribe(nuevo => expect(nuevo.id).toBe(3));
    const request = http.expectOne(API_PRODUCTOS);
    expect(request.request.method).toBe('POST');
    expect(request.request.body.id).toBeUndefined();
    request.flush({ ...item, id: 3 });
    expect(catalogo.productos().length).toBe(2);
  });

  it('PUT actualiza un producto existente', () => {
    catalogo.guardar({ ...item, precio: 2500 }).subscribe();
    const request = http.expectOne(`${API_PRODUCTOS}/1`);
    expect(request.request.method).toBe('PUT');
    request.flush({ ...item, precio: 2500 });
    expect(catalogo.productos()[0].precio).toBe(2500);
  });

  it('DELETE elimina un producto por su ID', () => {
    catalogo.eliminar(1).subscribe();
    const request = http.expectOne(`${API_PRODUCTOS}/1`);
    expect(request.request.method).toBe('DELETE');
    request.flush(null);
    expect(catalogo.productos().length).toBe(0);
  });
});

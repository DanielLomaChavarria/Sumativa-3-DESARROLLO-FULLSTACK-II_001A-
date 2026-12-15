import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Producto } from '../models/tienda.model';
/** Lectura GET de un archivo JSON estático, tal como se practicó en Semana 7. */
@Injectable({ providedIn: 'root' })
export class DatosJsonService {
  private readonly http = inject(HttpClient);
  /** @returns Observable con los productos del archivo público. */
  obtenerArchivo(): Observable<Producto[]> {
    return this.http.get<Producto[]>('/data/productos-semana7.json');
  }
}

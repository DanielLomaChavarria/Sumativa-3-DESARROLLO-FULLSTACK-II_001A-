import { CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { DatosJsonService } from '../services/datos-json.service';
import { CatalogoService } from '../services/catalogo.service';
import { Producto } from '../models/tienda.model';
/** Vista comparativa para demostrar JSON estático (S7) y API REST (S8). */
@Component({
  selector: 'app-fuentes-json', standalone: true,
  imports: [NgIf, NgFor, CurrencyPipe],
  templateUrl: './fuentes-json.component.html'
})
export class FuentesJsonComponent {
  private readonly datos = inject(DatosJsonService);
  readonly catalogo = inject(CatalogoService);
  readonly estaticos = signal<Producto[]>([]);
  readonly error = signal('');
  constructor() { this.leerArchivo(); }
  /** GET del JSON local de Semana 7. */
  leerArchivo(): void {
    this.datos.obtenerArchivo().subscribe({
      next: productos => { this.estaticos.set(productos); this.error.set(''); },
      error: () => this.error.set('No se pudo leer el archivo JSON público.')
    });
  }
  /** GET de la API REST de Semana 8. */
  actualizarApi(): void {
    this.catalogo.refrescar().subscribe({error: () => {}});
  }
}

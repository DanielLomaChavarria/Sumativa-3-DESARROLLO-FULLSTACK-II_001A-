import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe, NgFor, NgIf } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Categoria, Cliente, EstadoPedido, Producto } from '../models/tienda.model';
import { CatalogoService } from '../services/catalogo.service';
import { ClientesService } from '../services/clientes.service';
import { TiendaService } from '../services/tienda.service';

/**
 * Mantenedor académico: catálogo, fichas ficticias de clientes y seguimiento de pedidos.
 * @description Usa formularios reactivos, ngFor y ngIf; delega persistencia a los servicios.
 */
@Component({
  selector:'app-administrador', standalone:true,
  imports:[NgIf,NgFor,CurrencyPipe,DatePipe,ReactiveFormsModule,RouterLink],
  templateUrl:'./administrador.component.html'
})
export class AdministradorComponent {
  readonly catalogo=inject(CatalogoService);
  readonly clientes=inject(ClientesService);
  readonly tienda=inject(TiendaService);
  private readonly fb=inject(FormBuilder);
  readonly pestana=signal<'productos'|'clientes'|'pedidos'>('productos');
  readonly aviso=signal('');
  readonly exito=signal(true);
  readonly categorias: Categoria[]=['figuras','llaveros','accesorios','decoracion'];
  readonly imagenes=['dragon','astronauta','corazon','control','audifonos','lapices','maceta','luna'];
  readonly estados:EstadoPedido[]=['Recibido','En preparación','Listo para retiro','Entregado','Cancelado'];
  readonly formProducto=this.fb.nonNullable.group({
    id:[0],
    nombre:['',[Validators.required,Validators.minLength(2),Validators.maxLength(80)]],
    categoria:['figuras',Validators.required],
    precio:[1000,[Validators.required,Validators.min(100),Validators.max(10000000)]],
    stock:[0,[Validators.required,Validators.min(0),Validators.max(9999)]],
    imagen:['/img/dragon.svg',Validators.required],
    etiqueta:['',Validators.maxLength(30)],
    descripcion:['',[Validators.required,Validators.maxLength(250)]]
  });
  readonly formCliente=this.fb.nonNullable.group({
    id:[0],nombre:['',[Validators.required,Validators.minLength(3),Validators.maxLength(80)]],
    usuario:['demo',Validators.required],
    correo:['',[Validators.required,Validators.email]],
    direccion:[''],estado:['Activo',Validators.required]
  });
  /** Publica mensajes en el panel para confirmar o explicar operaciones. */
  private mostrar(mensaje:string,exito=true):void {this.aviso.set(mensaje);this.exito.set(exito);}
  /** Crea con POST o actualiza con PUT en el backend. */
  guardarProducto(): void {
    if (this.formProducto.invalid) {
      this.formProducto.markAllAsTouched();
      this.mostrar('Revisa nombre, descripción, precio y stock.', false);
      return;
    }
    const valores = this.formProducto.getRawValue();
    const producto: Producto = { ...valores, categoria: valores.categoria as Categoria };
    try {
      this.catalogo.guardar(producto).subscribe({
        next: () => {
          this.mostrar(`Producto ${valores.id ? 'actualizado (PUT)' : 'creado (POST)'} en JSON Server.`);
          this.limpiarProducto();
        },
        error: (error: Error) => this.mostrar('Error HTTP: ' + error.message, false)
      });
    } catch (error) {
      this.mostrar((error as Error).message, false);
    }
  }
  /** Carga los valores del producto en el formulario reactivo. */
  editarProducto(producto: Producto): void {
    this.pestana.set('productos');
    this.formProducto.setValue({ ...producto, id: Number(producto.id) });
    this.mostrar('Producto cargado: al guardar se enviará PUT.');
  }
  /** Restablece el formulario para el siguiente POST. */
  limpiarProducto(): void {
    this.formProducto.reset({ id: 0, nombre: '', categoria: 'figuras', precio: 1000,
      stock: 0, imagen: '/img/dragon.svg', etiqueta: '', descripcion: '' });
    this.formProducto.markAsUntouched();
  }
  /** DELETE de un producto tras confirmación. */
  eliminarProducto(producto: Producto): void {
    if (!window.confirm(`¿Eliminar del servidor el producto "${producto.nombre}"?`)) return;
    this.catalogo.eliminar(Number(producto.id)).subscribe({
      next: () => this.mostrar('Producto eliminado mediante DELETE.'),
      error: (error: Error) => this.mostrar('Error DELETE: ' + error.message, false)
    });
  }
  /** Reinicia el JSON de demostración mediante operaciones REST. */
  async restaurar(): Promise<void> {
    if (!window.confirm('¿Restaurar los 8 productos iniciales en JSON Server?')) return;
    try {
      await this.catalogo.restaurar();
      this.limpiarProducto();
      this.mostrar('Catálogo restaurado en JSON Server.');
    } catch (error) {
      this.mostrar('Error al restaurar: ' + (error as Error).message, false);
    }
  }
  /** Guarda una ficha ficticia de cliente con validaciones reactivas. */
  guardarCliente():void {
    if(this.formCliente.invalid){this.formCliente.markAllAsTouched();this.mostrar('Revisa el nombre y el correo del cliente.',false);return;}
    const v=this.formCliente.getRawValue();
    const nuevo:Cliente={id:v.id,nombre:v.nombre,usuario:v.usuario,correo:v.correo,direccion:v.direccion,
      estado:v.estado as Cliente['estado'],rol:'cliente'};
    try{this.clientes.guardar(nuevo);this.mostrar(`Ficha de cliente ${v.id?'modificada':'agregada'}.`);this.limpiarCliente();}
    catch(e){this.mostrar((e as Error).message,false);}
  }
  /** Carga los datos del cliente elegido en el formulario reactivo. */
  editarCliente(cliente:Cliente):void {this.pestana.set('clientes');this.formCliente.setValue({id:cliente.id,nombre:cliente.nombre,usuario:cliente.usuario,correo:cliente.correo,direccion:cliente.direccion,estado:cliente.estado});this.mostrar('Ficha de cliente cargada.');}
  /** Limpia el formulario sin borrar fichas existentes. */
  limpiarCliente():void {this.formCliente.reset({id:0,nombre:'',usuario:'demo',correo:'',direccion:'',estado:'Activo'});this.formCliente.markAsUntouched();}
  /** Activa o desactiva una ficha de cliente ficticia. */
  alternarCliente(id:number):void {this.clientes.alternar(id);this.mostrar('Estado del cliente actualizado.');}
  /** Elimina una ficha, previa confirmación. */
  eliminarCliente(cliente:Cliente):void {
    if(!window.confirm(`¿Eliminar la ficha de ${cliente.nombre}?`))return;
    this.clientes.eliminar(cliente.id);this.mostrar('Ficha eliminada.');
  }
  /** Actualiza el seguimiento de un pedido simulado. */
  actualizarPedido(id:number,estado:string):void {this.tienda.actualizarEstado(id,estado as EstadoPedido);this.mostrar('Estado del pedido actualizado.');}
}

/** Categorías disponibles en la tienda académica. */
export type Categoria = 'figuras' | 'llaveros' | 'accesorios' | 'decoracion';
/** Producto simulado, conservando la estructura de la Sumativa 1. */
export interface Producto {
  id: number;
  nombre: string;
  categoria: Categoria;
  precio: number;
  descripcion: string;
  imagen: string;
  stock: number;
  etiqueta: string;
}
export type Rol = 'administrador' | 'cliente';
/** Usuario ficticio que puede navegar según su rol. */
export interface Sesion {
  nombre: string;
  correo: string;
  rol: Rol;
}
/** Ficha de cliente sin contraseñas reales ni credenciales. */
export interface Cliente {
  id: number;
  nombre: string;
  usuario: string;
  correo: string;
  direccion: string;
  estado: 'Activo' | 'Inactivo';
  fecha?: string;
  rol: 'cliente';
}
export interface ItemCarrito {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
}
export type EstadoPedido = 'Recibido' | 'En preparación' | 'Listo para retiro' | 'Entregado' | 'Cancelado';
/** Representa el resultado de una compra de práctica sin cobro real. */
export interface Pedido {
  id: number;
  correo: string;
  fecha: string;
  items: ItemCarrito[];
  total: number;
  estado: EstadoPedido;
}

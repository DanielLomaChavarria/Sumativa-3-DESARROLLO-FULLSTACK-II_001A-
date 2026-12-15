import { Component, inject, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ClientesService } from '../services/clientes.service';
import { claveSegura, clavesCoinciden, edadMinima13 } from '../utils/validadores';
/** Registro mediante FormGroup con reglas de la Semana 5 y persistencia de ficha ficticia. */
@Component({selector:'app-registro',standalone:true,imports:[NgIf,ReactiveFormsModule,RouterLink],templateUrl:'./registro.component.html'})
export class RegistroComponent {
  private readonly fb = inject(FormBuilder);
  private readonly clientes = inject(ClientesService);
  readonly mensaje = signal('');
  readonly correcto = signal(false);
  readonly form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(3),Validators.maxLength(80)]],
    usuario: ['', [Validators.required, Validators.minLength(4),Validators.maxLength(25),Validators.pattern(/^[a-zA-Z0-9_]+$/)]],
    correo: ['', [Validators.required, Validators.email]],
    clave: ['', [Validators.required,claveSegura]],
    repetir: ['', Validators.required],
    fecha: ['', [Validators.required,edadMinima13]],
    direccion: ['', Validators.maxLength(120)]
  }, {validators:clavesCoinciden});
  /** Registra la ficha sin guardar ninguna contraseña. */
  registrar():void {
    this.mensaje.set('');this.correcto.set(false);
    if(this.form.invalid){this.form.markAllAsTouched();this.mensaje.set('Corrige los campos señalados antes de continuar.');return;}
    const v=this.form.getRawValue();
    try {
      this.clientes.guardar({id:0,nombre:v.nombre,usuario:v.usuario,correo:v.correo,
        fecha:v.fecha,direccion:v.direccion,estado:'Activo',rol:'cliente'});
      this.correcto.set(true);
      this.mensaje.set('Ficha de demostración registrada. Para entrar a la tienda utiliza una de las cuentas ficticias del login.');
      this.limpiar();
    }catch(e){this.mensaje.set((e as Error).message);}
  }
  /** Limpia campos y mensajes de validación. */
  limpiar():void {this.form.reset();this.form.markAsUntouched();}
}

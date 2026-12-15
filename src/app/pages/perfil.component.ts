import { Component, inject, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
/** Permite modificar datos ficticios del perfil sin alterar credenciales de demostración. */
@Component({selector:'app-perfil',standalone:true,imports:[NgIf,ReactiveFormsModule,RouterLink],templateUrl:'./perfil.component.html'})
export class PerfilComponent {
  private readonly auth=inject(AuthService);
  private readonly fb=inject(FormBuilder);
  readonly sesion=this.auth.sesion;
  readonly aviso=signal('');
  readonly form=this.fb.nonNullable.group({
    nombre:['',[Validators.required,Validators.minLength(3)]],
    correo:['',[Validators.required,Validators.email]],
    direccion:['',Validators.maxLength(120)]
  });
  constructor(){this.form.patchValue(this.auth.obtenerPerfil());}
  /** Guarda en el navegador los datos del perfil activo. */
  guardar():void {
    if(this.form.invalid){this.form.markAllAsTouched();this.aviso.set('Corrige los datos señalados.');return;}
    try{this.auth.guardarPerfil(this.form.getRawValue());this.aviso.set('Perfil actualizado correctamente.');}
    catch(e){this.aviso.set((e as Error).message);}
  }
}

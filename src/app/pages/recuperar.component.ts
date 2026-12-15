import { Component, inject, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
/** Recuperación de contraseña ficticia: solo valida un email, sin enviar mensajes reales. */
@Component({selector:'app-recuperar',standalone:true,imports:[NgIf,ReactiveFormsModule,RouterLink],templateUrl:'./recuperar.component.html'})
export class RecuperarComponent {
  private readonly fb=inject(FormBuilder);
  readonly enviado=signal(false);
  readonly form=this.fb.nonNullable.group({correo:['',[Validators.required,Validators.email]]});
  /** Informa una recuperación ficticia sin realizar envíos. */
  recuperar():void {this.form.markAllAsTouched();this.enviado.set(this.form.valid);}
}

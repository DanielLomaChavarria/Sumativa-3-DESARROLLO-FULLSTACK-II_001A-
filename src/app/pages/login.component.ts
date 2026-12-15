import { Component, inject, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
/** Inicio de sesión simulado con dos roles y formulario reactivo. */
@Component({selector:'app-login',standalone:true,imports:[NgIf,ReactiveFormsModule,RouterLink],templateUrl:'./login.component.html'})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly error = signal('');
  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    clave: ['', Validators.required]
  });
  /** Rellena los valores ficticios al elegir un rol de demostración. */
  demo(rol: 'cliente' | 'administrador'):void {
    this.form.setValue(rol === 'cliente'
      ? {email:'cliente@pandiwi.demo',clave:'Cliente123!'}
      : {email:'admin@pandiwi.demo',clave:'Admin123!'});
    this.error.set('');
  }
  /** Comprueba los datos ficticios y dirige al panel que corresponde al rol. */
  ingresar():void {
    this.error.set('');
    if (this.form.invalid) {this.form.markAllAsTouched();this.error.set('Completa un correo válido y una contraseña.');return;}
    const {email,clave} = this.form.getRawValue();
    if (!this.auth.ingresar(email,clave)) {this.error.set('Credenciales incorrectas. Usa una cuenta de demostración.');return;}
    this.router.navigateByUrl(this.auth.tieneRol('administrador')?'/administrador':'/');
  }
}

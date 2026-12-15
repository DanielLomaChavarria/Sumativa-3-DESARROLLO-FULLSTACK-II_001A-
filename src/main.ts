import { registerLocaleData } from '@angular/common';
import localeEsCl from '@angular/common/locales/es-CL';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { AppComponent } from './app/app.component';
import { rutas } from './app/app.routes';
registerLocaleData(localeEsCl);
/** Inicia Pandiwi 3D con componentes standalone y enrutamiento. */
bootstrapApplication(AppComponent, {
  providers: [provideRouter(rutas, withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })), provideHttpClient()]
}).catch(error => console.error('Error al iniciar Angular:', error));

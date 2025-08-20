import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

import { provideAnimations } from '@angular/platform-browser/animations';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura'; // 👈 tema moderno de PrimeNG

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimations(), // 👈 necesario para menús, diálogos, etc.
    providePrimeNG({
      theme: {
        preset: Aura, // 👈 puedes cambiar por Lara, Nora, etc.
        options: {
          darkModeSelector: '.dark' // 👈 opcional, si planeas usar dark mode
        }
      }
      // , ripple: true // 👈 opcional, efecto de ondas en botones
    })
  ]
};
import { bootstrapApplication } from '@angular/platform-browser';
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';

import { App } from './app/app';
import { appConfig } from './app/app.config';
import { AuthInterceptor } from './app/core/auth/auth.interceptor';

bootstrapApplication(App, {
  ...appConfig,
  providers: [
    ...(appConfig.providers ?? []),

    // 🔐 HttpClient + interceptores de DI
    provideHttpClient(
      withInterceptorsFromDi()
    ),

    // 🔐 Registrar interceptor clásico
    {
      provide: AuthInterceptor,
      useClass: AuthInterceptor,
    },
  ],
}).catch(err => console.error(err));

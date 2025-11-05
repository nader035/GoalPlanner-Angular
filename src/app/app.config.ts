import {
  ApplicationConfig,
  InjectionToken,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { LoggingInterceptor } from './core/interceptors/logging-interceptor';
import { TasksService } from './core/services/tasks-service';

export const TaskServiceToken = new InjectionToken<TasksService>('tasks-service-token');

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',

        anchorScrolling: 'enabled',
      })
    ),
    provideHttpClient(withInterceptors([LoggingInterceptor])),
    provideAnimations(),
  ],
};

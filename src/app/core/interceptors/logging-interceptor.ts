import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ActivityService } from '../services/activity-service';

export const LoggingInterceptor: HttpInterceptorFn = (req, next) => {
  const activityService = inject(ActivityService);
  const started = Date.now();
  const userId = localStorage.getItem('userId') || 'unknown';

  return next(req).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) {
        const method = req.method.toUpperCase();
        if (
          ['POST', 'PUT', 'DELETE'].includes(method) &&
          !req.url.includes('recent-activity') &&
          !req.url.includes('dashboard') &&
          !req.url.includes('users')
        ) {
          let actionType = '';
          let description = '';

          if (method === 'POST') actionType = 'create';
          else if (method === 'PUT') actionType = 'update';
          else if (method === 'DELETE') actionType = 'delete';

          const entity = extractEntityName(req.url);
          description = `${actionType.toUpperCase()} request on ${entity}`;

          activityService
            .logActivity({
              id: crypto.randomUUID(),
              activityType: actionType,
              activityDescription: description,
              activityDate: new Date().toISOString(),
              userId,
            })
            .subscribe({
              error: (err) => console.error('❌ Failed to log activity', err),
            });
          const elapsed = Date.now() - started;
          console.log(`✅ ${req.method} "${req.url}" took ${elapsed} ms`);
        }
      }
    })
  );
};

function extractEntityName(url: string): string {
  const parts = url.replace(environment.apiUrl, '').split('/');
  return parts[0] || 'unknown';
}

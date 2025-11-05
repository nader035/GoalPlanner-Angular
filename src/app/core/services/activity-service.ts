import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IActivity } from '../models/iactivity';
import { environment } from '../../../environments/environment';
import { catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ActivityService {
  constructor(protected http: HttpClient) {}

  logActivity(activity: IActivity) {
    return this.http.post(environment.apiUrl + 'recent-activity', activity).pipe(
      catchError((error) => {
        console.error('Failed to log activity', error);
        return throwError(() => new Error('Failed to log activity'));
      })
    );
  }
}

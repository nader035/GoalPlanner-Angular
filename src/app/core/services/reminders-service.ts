import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { throwError, tap, catchError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IReminder } from '../models/ireminder';
import { ActivityService } from './activity-service';

@Injectable({
  providedIn: 'root',
})
export class RemindersService {
  private reminders = signal<IReminder[]>([]);
  loadedReminders = this.reminders.asReadonly();

  constructor(protected http: HttpClient, private activityLog: ActivityService) {}

  private handleError(message: string) {
    return () => throwError(() => new Error(message));
  }

  getAll() {
    return this.http.get<IReminder[]>(`${environment.apiUrl}reminders`).pipe(
      tap((reminders) => this.reminders.set(reminders)),
      catchError(this.handleError('Failed to load reminders'))
    );
  }

  getById(id: string) {
    return this.http
      .get<IReminder>(`${environment.apiUrl}reminders/${id}`)
      .pipe(catchError(this.handleError('Failed to load reminder')));
  }

  create(reminder: IReminder) {
    reminder.id = crypto.randomUUID();
    this.reminders.update((reminders) => [...reminders, reminder]);

    return this.http.post<IReminder>(`${environment.apiUrl}reminders`, reminder).pipe(
      catchError((error) => {
        // roll back in case of error
        this.reminders.update((prev) => prev.filter((r) => r.id !== reminder.id));
        return throwError(() => new Error('Failed to create reminder'));
      })
    );
  }

  update(reminder: IReminder) {
    const prevReminders = this.reminders();
    const updatedReminders = prevReminders.map((r) => (r.id === reminder.id ? reminder : r));
    this.reminders.set(updatedReminders);

    return this.http.put<IReminder>(`${environment.apiUrl}reminders/${reminder.id}`, reminder).pipe(
      catchError((error) => {
        this.reminders.set(prevReminders);
        return throwError(() => new Error('Failed to update reminder'));
      })
    );
  }

  delete(id: string) {
    const prevReminders = this.reminders();
    const updatedReminders = prevReminders.filter((r) => r.id !== id);
    this.reminders.set(updatedReminders);

    return this.http.delete<IReminder>(`${environment.apiUrl}reminders/${id}`).pipe(
      catchError((error) => {
        this.reminders.set(prevReminders);
        return throwError(() => new Error('Failed to delete reminder'));
      })
    );
  }
}

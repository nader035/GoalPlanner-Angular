import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { IGoal } from '../models/igoal';
import { environment } from '../../../environments/environment';
import { catchError, tap, throwError } from 'rxjs';
import { ActivityService } from './activity-service';

@Injectable({
  providedIn: 'root',
})
export class GoalsService {
  private goals = signal<IGoal[]>([]);
  loadedGoals = this.goals.asReadonly();
  constructor(protected http: HttpClient, private activityLog: ActivityService) {}

  private handleError(message: string) {
    return () => throwError(() => new Error(message));
  }

  getAll() {
    return this.http.get<IGoal[]>(`${environment.apiUrl}goals`).pipe(
      tap((goals) => this.goals.set(goals)),
      catchError(this.handleError('Failed to load goals'))
    );
  }

  getById(id: string) {
    return this.http
      .get<IGoal>(`${environment.apiUrl}goals/${id}`)
      .pipe(catchError(this.handleError('Failed to load goal')));
  }

  create(goal: IGoal) {
    goal.id = crypto.randomUUID();
    this.goals.update((goals) => [...goals, goal]);

    return this.http
      .post<IGoal>(`${environment.apiUrl}goals`, goal)
      .pipe(catchError(this.handleError('Failed to create goal')));
  }

  update(goal: IGoal) {
    this.goals.update((goals) => goals.map((g) => (g.id === goal.id ? goal : g)));

    return this.http
      .put<IGoal>(`${environment.apiUrl}goals/${goal.id}`, goal)
      .pipe(catchError(this.handleError('Failed to update goal')));
  }

  delete(id: string) {
    this.goals.update((goals) => goals.filter((g) => g.id !== id));

    return this.http
      .delete(`${environment.apiUrl}goals/${id}`)
      .pipe(catchError(this.handleError('Failed to delete goal')));
  }
}

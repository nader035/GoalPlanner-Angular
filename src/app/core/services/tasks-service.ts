import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { ITask } from '../models/itask';
import { catchError, tap, throwError } from 'rxjs';
import { ActivityService } from './activity-service';

@Injectable({
  providedIn: 'root',
})
export class TasksService {
  private tasks = signal<ITask[]>([]);
  loadedTasks = this.tasks.asReadonly();
  constructor(protected http: HttpClient, private activityLog: ActivityService) {}
  getAll() {
    return this.http.get<ITask[]>(environment.apiUrl + 'tasks').pipe(
      tap((tasks: ITask[]) => {
        this.tasks.set(tasks);
      }),
      catchError((error) => {
        return throwError(() => new Error('Failed load tasks'));
      })
    );
  }
  getById(id: string) {
    return this.http.get<ITask>(environment.apiUrl + 'tasks/' + id).pipe(
      catchError((error) => {
        return throwError(() => new Error('Failed load task'));
      })
    );
  }
  create(task: ITask) {
    task.id = crypto.randomUUID();
    task.createdDate = new Date().toISOString();
    const prevTasks = this.tasks();
    const updatedUserstasks = [...prevTasks, task];
    this.tasks.set(updatedUserstasks);
    return this.http.post<ITask>(environment.apiUrl + 'tasks', task).pipe(
      catchError((error) => {
        this.tasks.set(prevTasks);
        return throwError(() => new Error('Failed create task'));
      })
    );
  }
  update(task: ITask) {
    const prevTasks = this.tasks();
    const updatedTasks = prevTasks.map((t) => {
      if (t.id === task.id) {
        return task;
      }
      return t;
    });
    this.tasks.set(updatedTasks);
    return this.http.put<ITask>(environment.apiUrl + 'tasks/' + task.id, task).pipe(
      catchError((error) => {
        this.tasks.set(prevTasks);
        return throwError(() => new Error('Failed update task'));
      })
    );
  }
  delete(id: string) {
    const prevTasks = this.tasks();
    const updatedTasks = prevTasks.filter((t) => t.id !== id);
    this.tasks.set(updatedTasks);
    return this.http.delete<ITask>(environment.apiUrl + 'tasks/' + id).pipe(
      catchError((error) => {
        this.tasks.set(prevTasks);
        return throwError(() => new Error('Failed delete task'));
      })
    );
  }

  getUserTasks(userId: string): ITask[] {
    return this.tasks().filter((t) => t.userId === userId);
  }

  getUserTasksCount(userId: string): number {
    return this.tasks().filter((t) => t.userId === userId).length;
  }

  getActiveTasksCount(userId: string): number {
    return this.tasks().filter(
      (t) => t.userId === userId && (t.status === 'pending' || t.status === 'in-progress')
    ).length;
  }

  getCompletedTasksCount(userId: string): number {
    return this.tasks().filter((t) => t.userId === userId && (t.status === 'done' || t.isCompleted))
      .length;
  }

  completeTask(taskId: string) {
    const prevTasks = this.tasks();
    const updatedTasks = prevTasks.map((t) => {
      if (t.id === taskId) {
        t.isCompleted = true;
        t.status = 'done';
        return t;
      }
      return t;
    });
    this.tasks.set(updatedTasks);
    return this.http
      .put<ITask>(
        environment.apiUrl + 'tasks/' + taskId,
        updatedTasks.find((t) => t.id === taskId)
      )
      .pipe(
        tap((task: ITask) => {
          this.http.post(environment.apiUrl + 'complete', {
            taskId: task.id,
            completionDate: new Date().toISOString(),
          });
        }),
        catchError((error) => {
          this.tasks.set(prevTasks);
          return throwError(() => new Error('Failed complete task'));
        })
      );
  }
  unCompleteTask(taskId: string) {
    const prevTasks = this.tasks();
    const updatedTasks = prevTasks.map((t) => {
      if (t.id === taskId) {
        t.isCompleted = false;
        t.status = 'pending';
        return t;
      }
      return t;
    });
    this.tasks.set(updatedTasks);
    return this.http
      .put<ITask>(
        environment.apiUrl + 'tasks/' + taskId,
        updatedTasks.find((t) => t.id === taskId)
      )
      .pipe(
        tap((task: ITask) => {
          this.http.post(environment.apiUrl + 'uncomplete', {
            taskId: task.id,
            completionDate: new Date().toISOString(),
          });
        }),
        catchError((error) => {
          this.tasks.set(prevTasks);
          return throwError(() => new Error('Failed uncomplete task'));
        })
      );
  }
}

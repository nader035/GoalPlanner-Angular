import { effect, Injectable, signal } from '@angular/core';
import { IDashboard } from '../models/idashboard';
import { HttpClient } from '@angular/common/http';
import { GoalsService } from './goals-service';
import { TasksService } from './tasks-service';
import { catchError, of, switchMap, tap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RemindersService } from './reminders-service';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private dashboard = signal<IDashboard | null>(null);
  dashboardView = this.dashboard.asReadonly();
  constructor(
    protected http: HttpClient,
    private goalsService: GoalsService,
    private tasksService: TasksService,
    private remindersService: RemindersService
  ) {}
  refreshDashboard() {
    const userId = localStorage.getItem('userId');
    if (!userId) return throwError(() => new Error('User not found'));

    return this.http.get<IDashboard[]>(`${environment.apiUrl}dashboard?userId=${userId}`).pipe(
      switchMap((dashboards) => {
        if (dashboards.length === 0) {
          // 🟢 لو مفيش Dashboard، اعمل واحد جديد
          return this.createDashboard(userId);
        } else {
          // 🟢 لو موجود Dashboard، حدّثه
          const currentDash = dashboards[0];
          this.dashboard.set(currentDash);

          const newData = this.generateDashboardData(userId);
          newData.id = currentDash.id; // ✅ استخدم الـ id الحقيقي

          return this.updateDashboard(newData);
        }
      }),
      catchError((err) => {
        console.error('Failed to refresh dashboard', err);
        return throwError(() => new Error('Failed to refresh dashboard'));
      })
    );
  }

  /** 🧩 إنشاء داشبورد جديد عند أول تسجيل */
  createDashboard(userId: string) {
    const newDash: IDashboard = {
      id: crypto.randomUUID(),
      userId,
      totalTasks: 0,
      completedTasks: 0,
      activeGoals: 0,
      inProgressGoals: 0,
      totalReminders: 0,
      upcomingReminders: 0,
      completionRate: '0%',
    };

    return this.http
      .post<IDashboard>(`${environment.apiUrl}dashboard`, newDash)
      .pipe(catchError(() => throwError(() => new Error('Failed to create dashboard'))));
  }

  /** 📊 توليد بيانات الداشبورد الديناميكية */
  private generateDashboardData(userId: string): IDashboard {
    const goals = this.goalsService.loadedGoals().filter((g) => g.userId === userId);
    const tasks = this.tasksService.loadedTasks().filter((t) => t.userId === userId);
    const reminders = this.remindersService.loadedReminders().filter((r) => r.userId === userId);

    // 🧠 Tasks
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((t) => t.status === 'done' || t.isCompleted).length;

    // 🧠 Goals
    const activeGoals = goals.filter((g) => g.status === 'active').length;
    const inProgressGoals = goals.filter((g) => g.status === 'in-progress').length;

    // 🧠 Reminders
    const totalReminders = reminders.length;
    const upcomingReminders = reminders.filter(
      (r) => new Date(r.reminderDateTime) > new Date()
    ).length;

    // 🧮 Completion Rate
    const completionRate =
      totalTasks > 0 ? `${Math.round((completedTasks / totalTasks) * 100)}%` : '0%';

    return {
      id: this.dashboard()?.id ?? '',
      userId,
      totalTasks,
      completedTasks,
      activeGoals,
      inProgressGoals,
      totalReminders,
      upcomingReminders,
      completionRate,
    };
  }

  /** 📥 تحميل الداشبورد عند تسجيل الدخول */
  loadDashboard(userId: string) {
    return this.http.get<IDashboard[]>(`${environment.apiUrl}dashboard?userId=${userId}`).pipe(
      tap((dashboards) => {
        if (dashboards.length === 0) {
          this.createDashboard(userId).subscribe({
            next: (newDash) => this.dashboard.set(newDash),
            error: (err) => console.error('Failed to create dashboard', err),
          });
        } else {
          this.dashboard.set(dashboards[0]);
        }
      }),
      catchError(() => throwError(() => new Error('Failed to load dashboard')))
    );
  }

  /** 🔁 تحديث الداشبورد تلقائيًا */
  private updateDashboard(data: IDashboard) {
    if (!data.userId) return throwError(() => new Error('User ID missing'));

    return this.http.put(`${environment.apiUrl}dashboard/${data.id}`, data).pipe(
      tap(() => this.dashboard.set(data)),
      catchError((err) => {
        console.error('Failed to update dashboard', err);
        return throwError(() => new Error('Failed to update dashboard'));
      })
    );
  }
}

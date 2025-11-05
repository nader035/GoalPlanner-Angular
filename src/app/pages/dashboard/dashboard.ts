import { Component, inject, OnInit } from '@angular/core';
import { PageContainer } from '../../shared/components/page-container/page-container';
import { DashboardService } from '../../core/services/dashboard-service';
import { AuthService } from '../../core/services/auth-service';

@Component({
  selector: 'app-dashboard',
  imports: [PageContainer],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  isLoading = false;

  private dashboardService = inject(DashboardService);
  private authService = inject(AuthService);
  dashboard = this.dashboardService.dashboardView;
  dashboardData: { title: string; value: string | number }[] = [];

  ngOnInit(): void {
    this.isLoading = true;
    const userId = this.authService.getUserId();
    if (!userId) return;
    this.dashboardService.loadDashboard(userId).subscribe({
      next: (data) => {
        this.isLoading = false;
        this.dashboardData = this.transformDashboardData(data[0]);
      },
      complete: () => (this.isLoading = false),
      error: (err) => {
        this.isLoading = false;
        console.error(err.message);
      },
    });
  }
  private transformDashboardData(dashboard: any) {
    if (!dashboard) return [];
    return [
      { title: 'Total Tasks', value: dashboard.totalTasks },
      { title: 'Completed Tasks', value: dashboard.completedTasks },
      { title: 'Active Goals', value: dashboard.activeGoals },
      { title: 'In Progress Goals', value: dashboard.inProgressGoals },
      { title: 'Total Reminders', value: dashboard.totalReminders },
      { title: 'Upcoming Reminders', value: dashboard.upcomingReminders },
      { title: 'Completion Rate', value: dashboard.completionRate },
    ];
  }
}

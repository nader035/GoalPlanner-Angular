import { Component, inject, input, OnInit } from '@angular/core';
import { ITask } from '../../../../core/models/itask';
import { TasksService } from '../../../../core/services/tasks-service';
import { DashboardService } from '../../../../core/services/dashboard-service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-task-item',
  imports: [NgClass],
  templateUrl: './task-item.html',
  styleUrl: './task-item.css',
})
export class TaskItem implements OnInit {
  task = input.required<ITask>();
  isCompleted = false;
  private taskService = inject(TasksService);
  private dashboardService = inject(DashboardService);
  ngOnInit(): void {
    this.isCompleted = this.task().isCompleted;
  }
  onRemove() {
    this.taskService.delete(this.task().id).subscribe({
      next: () => {
        this.dashboardService.refreshDashboard().subscribe();
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
  onComplete() {
    if (this.isCompleted) {
      this.taskService.unCompleteTask(this.task().id).subscribe({
        next: () => {
          this.dashboardService.refreshDashboard().subscribe();
        },
        error: (err) => {
          console.error(err);
        },
      });
    } else {
      this.taskService.completeTask(this.task().id).subscribe({
        next: () => {
          this.dashboardService.refreshDashboard().subscribe();
        },
        error: (err) => {
          console.error(err);
        },
      });
    }
    this.isCompleted = !this.isCompleted;
  }
}

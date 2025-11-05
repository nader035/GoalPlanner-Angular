import { Component, computed, inject, OnInit } from '@angular/core';
import { PageContainer } from '../../shared/components/page-container/page-container';
import { TasksService } from '../../core/services/tasks-service';
import { AuthService } from '../../core/services/auth-service';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ITask } from '../../core/models/itask';
import { DashboardService } from '../../core/services/dashboard-service';
import { TasksList } from './tasks-list/tasks-list';

@Component({
  selector: 'app-tasks',
  imports: [PageContainer, FormsModule, ReactiveFormsModule, TasksList],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit {
  private tasksService = inject(TasksService);
  private authService = inject(AuthService);
  private dashboardService = inject(DashboardService);
  private fb = inject(FormBuilder);
  tasks = this.tasksService.loadedTasks;
  userId = computed(() => this.authService.getUserId());
  constructor() {
    this.createTaskForm();
  }
  ngOnInit() {
    this.tasksService.getAll().subscribe();
  }
  getTasksCount = computed(() => {
    return this.tasksService.getUserTasksCount(this.userId()!);
  });
  getActiveTasksCount = computed(() => {
    return this.tasksService.getActiveTasksCount(this.userId()!);
  });
  getCompletedTasksCount = computed(() => {
    return this.tasksService.getCompletedTasksCount(this.userId()!);
  });
  taskForm!: FormGroup;

  createTaskForm() {
    this.taskForm = this.fb.group({
      taskName: ['', Validators.required],
      description: ['', Validators.required],
      priority: ['medium', Validators.required],
      frequency: ['once', Validators.required],
      startDate: ['', Validators.required],
      dueDate: ['', Validators.required],
      category: ['general', Validators.required],
    });
  }
  onSubmit() {
    console.log(this.taskForm.value);
    if (this.taskForm.invalid) return;
    const userId = localStorage.getItem('userId') ?? '';
    const newTask: ITask = {
      id: crypto.randomUUID(),
      ...this.taskForm.value,
      status: 'pending',
      isCompleted: false,
      createdDate: new Date().toISOString(),
      userId,
    };
    this.tasksService.create(newTask).subscribe({
      next: () => {
        console.log('Task created successfully');
        this.taskForm.reset();
        this.dashboardService.refreshDashboard().subscribe();
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}

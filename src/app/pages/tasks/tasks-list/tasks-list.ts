import { Component, computed, inject, signal } from '@angular/core';
import { TasksService } from '../../../core/services/tasks-service';
import { TaskItem } from './task-item/task-item';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tasks-list',
  imports: [TaskItem, FormsModule],
  templateUrl: './tasks-list.html',
  styleUrl: './tasks-list.css',
})
export class TasksList {
  selectedFilter = signal<string>('all');
  searchTerm = signal<string>('');
  tService = inject(TasksService);
  tasks = computed(() => {
    switch (this.selectedFilter()) {
      case 'all':
        return this.tService.loadedTasks();
      case 'active':
        return this.tService.loadedTasks().filter((task) => task.isCompleted === false);
      case 'completed':
        return this.tService.loadedTasks().filter((task) => task.isCompleted === true);
      default:
        return this.tService.loadedTasks();
    }
  });

  filteredTasks = computed(() => {
    return this.tasks().filter((task) =>
      task.taskName.toLowerCase().startsWith(this.searchTerm().toLowerCase())
    );
  });
  onChangeTasksFilter(filter: string) {
    this.selectedFilter.set(filter);
  }
}

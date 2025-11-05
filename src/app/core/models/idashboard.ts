export interface IDashboard {
  id: string;
  userId: string;
  totalTasks: number;
  completedTasks: number;
  activeGoals: number;
  inProgressGoals: number;
  totalReminders: number;
  upcomingReminders: number;
  completionRate: string;
}

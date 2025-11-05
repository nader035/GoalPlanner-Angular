
export interface ITask {
  id: string;
  taskName: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  frequency: string;
  status: 'pending' | 'in-progress' | 'done';
  createdDate: string;
  startDate: string;
  dueDate: string;
  category: string;
  isCompleted: boolean;
  userId: string;
}


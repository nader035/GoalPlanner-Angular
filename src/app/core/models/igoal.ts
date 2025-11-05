export interface IGoal {
  id: string;
  goalName: string;
  description: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'in-progress' | 'completed';
  userId: string;
  milestones: {
    milestoneId: number;
    milestoneName: string;
    description: string;
    targetDate: string;
    isCompleted: boolean;
  }[];
}

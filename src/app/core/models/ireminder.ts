export interface IReminder {
  id: string;
  title: string;
  description: string;
  reminderDateTime: string;
  isAcknowledged: boolean;
  userId: string;
}

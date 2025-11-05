import { Component } from '@angular/core';

@Component({
  selector: 'app-features',
  imports: [],
  templateUrl: './features.html',
  styleUrl: './features.css',
})
export class Features {
  features = [
    {
      icon: 'bi bi-grid-3x3-gap',
      title: 'Real-time Dashboard',
      description:
        'Track all your goals and tasks in one beautiful, intuitive dashboard with live updates.',
    },
    {
      icon: 'bi bi-clock',
      title: 'Task & Reminder Management',
      description:
        'Never miss a deadline with intelligent reminders and seamless task organization.',
    },
    {
      icon: 'bi bi-people',
      title: 'Multi-user Support',
      description:
        'Perfect for individuals and teams. Admins and customers with distinct access levels.',
    },
    {
      icon: 'bi bi-lightning',
      title: 'Simple Signup Process',
      description: 'Get started in seconds with our streamlined onboarding experience.',
    },
  ];
}

import { Component, OnInit } from '@angular/core';
@Component({
  selector: 'app-how-it-works',
  templateUrl: './how-it-works.html',
  styleUrl: './how-it-works.css',
})
export class HowItWorks {
  steps = [
    {
      icon: 'bi bi-bullseye',
      title: 'Set your goal',
      description: 'Define clear, actionable goals that align with your vision and aspirations.',
    },
    {
      icon: 'bi bi-list-check',
      title: 'Organize your tasks',
      description: 'Break down your goals into manageable tasks and track your progress daily.',
    },
    {
      icon: 'bi bi-bell',
      title: 'Get smart reminders',
      description:
        'Stay on track with intelligent notifications that keep you focused and motivated.',
    },
  ];

}

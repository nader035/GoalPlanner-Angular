import { Component } from '@angular/core';

@Component({
  selector: 'app-testimonials',
  imports: [],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials {
  testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Product Manager',
      image: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?w=150&h=150&fit=crop',
      quote:
        "Goal Tracker transformed how I manage my daily tasks. I've never been more productive!",
      rating: 5,
    },
    {
      name: 'Michael Rodriguez',
      role: 'Entrepreneur',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop',
      quote:
        'The smart reminders keep me on track. This app is a game-changer for busy professionals.',
      rating: 5,
    },
    {
      name: 'Emily Watson',
      role: 'Designer',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&h=150&fit=crop',
      quote:
        "Beautiful design meets powerful functionality. It's everything I needed in one place.",
      rating: 5,
    },
  ];
}

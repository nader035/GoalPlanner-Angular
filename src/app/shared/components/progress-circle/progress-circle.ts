import { animate, style, transition, trigger } from '@angular/animations';
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-progress-circle',
  imports: [],
  templateUrl: './progress-circle.html',
  styleUrl: './progress-circle.css',
  animations: [
    trigger('fadeScale', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.8)' }),
        animate('800ms ease-out', style({ opacity: 1, transform: 'scale(1)' })),
      ]),
    ]),
  ],
})
export class ProgressCircle implements OnInit {
  @Input() target = 100;
  @Input() duration = 2000; // مدة الزيادة لحد 100%
  @Input() delay = 2000; // وقت الانتظار بعد النهاية

  progress = 0;
  circumference = 502;
  strokeDashoffset = 502;
  private intervalId: any;

  ngOnInit(): void {
    this.startLoop();
  }

  private startLoop(): void {
    this.animateProgress(() => {
      setTimeout(() => {
        this.progress = 0;
        this.strokeDashoffset = this.circumference;
        this.startLoop(); // إعادة التشغيل بعد الانتظار
      }, this.delay);
    });
  }

  private animateProgress(onComplete: () => void): void {
    const steps = 100;
    const increment = this.target / steps;
    const intervalTime = this.duration / steps;

    let current = 0;
    clearInterval(this.intervalId);

    this.intervalId = setInterval(() => {
      current += increment;
      if (current >= this.target) {
        current = this.target;
        clearInterval(this.intervalId);
        onComplete(); // لما يخلص 100%
      }
      this.progress = Math.round(current);
      this.strokeDashoffset = this.circumference - (this.circumference * this.progress) / 100;
    }, intervalTime);
  }
}

import { Component } from '@angular/core';
import { ProgressCircle } from "../../../../shared/components/progress-circle/progress-circle";

@Component({
  selector: 'app-hero',
  imports: [ProgressCircle],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class Hero {

}

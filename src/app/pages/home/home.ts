import { Component } from '@angular/core';
import { PageContainer } from '../../shared/components/page-container/page-container';
import { Hero } from './components/hero/hero';
import { PageTitle } from '../../shared/components/page-title/page-title';
import { HowItWorks } from './components/how-it-works/how-it-works';
import { Features } from './components/features/features';
import { Action } from './components/action/action';
import { Testimonials } from "./components/testimonials/testimonials";
import { SectionContainer } from "./components/shared/section-container/section-container";

@Component({
  selector: 'app-home',
  imports: [PageContainer, Hero, PageTitle, HowItWorks, Features, Action, Testimonials, SectionContainer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}

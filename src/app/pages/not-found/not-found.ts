import { Component } from '@angular/core';
import { PageContainer } from '../../shared/components/page-container/page-container';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [PageContainer, RouterLink],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
})
export class NotFound {}

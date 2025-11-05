import { Component, effect, ElementRef, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLinkActive, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  private authService = inject(AuthService);
  private route = inject(Router);
  currentUser = this.authService.user$;
  isLoggedIn = signal(false);
  userName = signal<string | null>(null);

  constructor() {
    effect(() => {
      const user = this.currentUser();
      this.isLoggedIn.set(!!user);
      this.userName.set(user ? user.name : 'Unknown');
    });
  }
  ngOnInit(): void {
    this.authService.loadUserFromStorage();
  }
  logout() {
    this.route.navigate(['/']);
    this.authService.logout();
  }
}

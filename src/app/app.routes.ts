import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Goals } from './pages/goals/goals';
import { Reminders } from './pages/reminders/reminders';
import { Tasks } from './pages/tasks/tasks';
import { Dashboard } from './pages/dashboard/dashboard';
import { Login } from './pages/Auth/login/login';
import { Signup } from './pages/Auth/signup/signup';
import { authGuard } from './core/guards/auth-guard';
import { NotFound } from './pages/not-found/not-found';
import { ComingSoon } from './pages/coming-soon/coming-soon';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'signup',
    component: Signup,
  },

  {
    path: 'home',
    component: Home,
  },
  {
    path: 'goals',
    component: ComingSoon,
    canMatch: [authGuard],
  },
  {
    path: 'reminders',
    component: ComingSoon,
    canMatch: [authGuard],
  },
  {
    path: 'tasks',
    component: Tasks,
    canMatch: [authGuard],
  },
  {
    path: 'dashboard',
    component: Dashboard,
    canMatch: [authGuard],
  },
  {
    path: '**',
    component: NotFound,
  },
];

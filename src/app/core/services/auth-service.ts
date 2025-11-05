import { Injectable, signal } from '@angular/core';
import { IUser } from '../models/iuser';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { catchError, delay, map, of, switchMap, tap, throwError } from 'rxjs';
import { UsersService } from './users-service';
import { ValidatorFn, AbstractControl, ValidationErrors } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private currentUser = signal<IUser | null>(null);
  user$ = this.currentUser.asReadonly();
  constructor(private http: HttpClient, private userService: UsersService) {}
  isAuth() {
    return !!this.currentUser();
  }
  getUserId() {
    const userId = localStorage.getItem('userId');
    if (userId === null) return null;
    return userId;
  }
  signup(user: IUser) {
    return this.http.get<IUser[]>(`${environment.apiUrl}users?email=${user.email}`).pipe(
      delay(2000),
      switchMap((users) => {
        console.log(users);
        if (users.length > 0) {
          return throwError(() => new Error('EMAIL_EXISTS'));
        } else {
          return this.http.post<IUser>(`${environment.apiUrl}users`, user).pipe(
            tap((newUser) => {
              if (!newUser) return;
              this.currentUser.set(newUser);
              localStorage.setItem('userId', String(newUser.id));
            })
          );
        }
      })
    );
  }
  login(email: string, password: string) {
    return this.http
      .get<IUser[]>(`${environment.apiUrl}users?email=${email}&password=${password}`)
      .pipe(
        switchMap((users) => {
          if (users.length === 0) {
            return throwError(() => new Error('INVALID_CREDENTIALS'));
          }

          const user = users[0];
          this.currentUser.set(user);
          localStorage.setItem('userId', String(user.id));

          return of(user);
        }),
        catchError((error) => {
          if (error.message === 'INVALID_CREDENTIALS') {
            return throwError(() => new Error('INVALID_CREDENTIALS'));
          }
          return throwError(() => new Error('LOGIN_FAILED'));
        })
      );
  }

  loadUserFromStorage() {
    const id = localStorage.getItem('userId');
    if (!id) return;

    this.http.get<IUser>(`${environment.apiUrl}users/${id}`).subscribe({
      next: (user) => this.currentUser.set(user),
      error: () => this.logout(),
    });
  }

  logout() {
    this.currentUser.set(null);
    localStorage.removeItem('userId');
  }

  passwordMatchValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
    const password = group.get('password')!.value;
    const confirmPassword = group.get('confirmPassword')!.value;

    if (!password || !confirmPassword) return null;

    return password === confirmPassword ? null : { passwordMismatch: true };
  };
}

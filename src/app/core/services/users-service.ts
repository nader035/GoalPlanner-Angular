import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { IUser } from '../models/iuser';
import { catchError, tap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  constructor(protected http: HttpClient) {}
  private users = signal<IUser[]>([]);
  usersLoaded = this.users.asReadonly();
  get() {
    return this.http.get<IUser[]>(environment.apiUrl + 'users').pipe(
      tap({
        next: (value) => {
          this.users.set(value);
        },
      }),
      catchError((error) => {
        return throwError(() => new Error('Failed to Loading Users'));
      })
    );
  }
  getById(id: string) {
    return this.http.get(environment.apiUrl + 'users/' + id).pipe(
      catchError((error) => {
        return throwError(() => new Error('Failed to Loading User'));
      })
    );
  }
  getByEmail(email: string) {
    return this.http.get<IUser[]>(environment.apiUrl + 'users' + `?email=${email}`).pipe(
      catchError((error) => {
        return throwError(() => new Error('Failed to Loading User'));
      })
    );
  }
  create(user: IUser) {
    user.id = Math.random().toString(36).substring(2, 15);
    const prevUsers = this.users();
    const updatedUsers = [...prevUsers, user];
    this.users.set(updatedUsers);
    return this.http.post(environment.apiUrl + 'users', user).pipe(
      catchError((error) => {
        this.users.set(prevUsers);
        return throwError(() => new Error('Failed to Create User'));
      })
    );
  }
  update(id: string, user: IUser) {
    const prevUsers = this.users();
    if (prevUsers.some((user) => user.id === id)) {
      const updatedUsers = prevUsers.map((user) => {
        if (user.id === id) {
          return { ...user, ...user };
        }
        return user;
      });
      this.users.set(updatedUsers);
    }
    return this.http.put(environment.apiUrl + 'users/' + id, user).pipe(
      catchError((error) => {
        this.users.set(prevUsers);
        return throwError(() => new Error('Failed to Update User'));
      })
    );
  }

  delete(id: string) {
    const prevUsers = this.users();
    if (prevUsers.some((user) => user.id === id)) {
      const updatedUsers = prevUsers.filter((user) => user.id !== id);
      this.users.set(updatedUsers);
    }
    return this.http.delete(environment.apiUrl + 'users/' + id).pipe(
      catchError((error) => {
        this.users.set(prevUsers);
        return throwError(() => new Error('Failed to Delete User'));
      })
    );
  }
}

import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

export interface User {
  username: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8000';

  // Przechowuje aktualnie zalogowanego użytkownika (lub null)
  currentUser = signal<User | null>(null);

  login(username: string, password: string) {
    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);

    return this.http
      .post<User>(`${this.apiUrl}/login`, formData, { withCredentials: true })
      .pipe(tap((user) => this.currentUser.set(user)));
  }

  logout() {
    return this.http
      .post(`${this.apiUrl}/logout`, {}, { withCredentials: true })
      .pipe(tap(() => this.currentUser.set(null)));
  }

  checkAuth() {
    return this.http
      .get<User>(`${this.apiUrl}/me`, { withCredentials: true })
      .pipe(
        tap({
          next: (user) => this.currentUser.set(user),
          error: () => this.currentUser.set(null),
        })
      );
  }

  isLoggedIn(): boolean {
    return this.currentUser() !== null;
  }

  hasAnyRole(roles: string[]): boolean {
    const role = this.currentUser()?.role;
    return role ? roles.includes(role) : false;
  }
}
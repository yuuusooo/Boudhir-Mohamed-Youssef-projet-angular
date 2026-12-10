import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, catchError, map, of, tap } from 'rxjs';

import { API_URL, ApiError } from '../api';

export type Role = 'stakeholder' | 'lead';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput extends LoginInput {
  name: string;
  role: Role;
}

interface AuthResponse {
  token: string;
  user: User;
}

const TOKEN_KEY = 'fairshare.token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  readonly token = signal<string | null>(localStorage.getItem(TOKEN_KEY));
  readonly currentUser = signal<User | null>(null);
  readonly isLoggedIn = computed(() => this.currentUser() !== null);
  readonly role = computed(() => this.currentUser()?.role ?? null);

  login(input: LoginInput): Observable<User> {
    return this.http.post<AuthResponse>(`${API_URL}/auth/login`, input).pipe(
      tap((res) => this.startSession(res)),
      map((res) => res.user),
    );
  }

  register(input: RegisterInput): Observable<User> {
    return this.http.post<AuthResponse>(`${API_URL}/auth/register`, input).pipe(
      tap((res) => this.startSession(res)),
      map((res) => res.user),
    );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.token.set(null);
    this.currentUser.set(null);
  }

  /** Au démarrage : si un jeton existe, recharge l'utilisateur. Un 401 efface le jeton. */
  restoreSession(): Observable<unknown> {
    if (!this.token()) {
      return of(null);
    }
    return this.http.get<User>(`${API_URL}/auth/me`).pipe(
      tap((user) => this.currentUser.set(user)),
      catchError((err: ApiError) => {
        if (err.status === 401) {
          this.logout();
        }
        return of(null);
      }),
    );
  }

  private startSession(res: AuthResponse): void {
    localStorage.setItem(TOKEN_KEY, res.token);
    this.token.set(res.token);
    this.currentUser.set(res.user);
  }
}

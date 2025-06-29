import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import {
  BehaviorSubject,
  Observable,
  throwError,
  timer,
  Subscription,
} from 'rxjs';
import { tap, catchError, switchMap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'hr_manager' | 'manager' | 'employee';
  permissions: string[];
  avatarUrl?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly TOKEN_KEY = 'emp_access_token';
  private readonly REFRESH_KEY = 'emp_refresh_token';
  private readonly USER_KEY = 'emp_user';

  private currentUserSubject = new BehaviorSubject<AuthUser | null>(null);
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  private refreshTimerSub?: Subscription;

  public currentUser$ = this.currentUserSubject.asObservable();
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  initializeAuth(): void {
    const token = this.getAccessToken();
    const user = this.getStoredUser();
    if (token && user && !this.isTokenExpired(token)) {
      this.currentUserSubject.next(user);
      this.isAuthenticatedSubject.next(true);
      this.scheduleTokenRefresh(token);
    } else if (this.getRefreshToken()) {
      this.refreshTokens().subscribe({
        error: () => this.logout(),
      });
    } else {
      this.logout();
    }
  }

  login(credentials: LoginCredentials): Observable<AuthTokens> {
    return this.http
      .post<{ tokens: AuthTokens; user: AuthUser }>(
        `${environment.apiUrl}/auth/login`,
        credentials
      )
      .pipe(
        tap((response) => {
          this.storeTokens(response.tokens);
          this.storeUser(response.user);
          this.currentUserSubject.next(response.user);
          this.isAuthenticatedSubject.next(true);
          this.scheduleTokenRefresh(response.tokens.accessToken);
        }),
        switchMap((response) => [response.tokens]),
        catchError((error) => {
          const message =
            error.error?.message || 'Login failed. Please try again.';
          return throwError(() => new Error(message));
        })
      );
  }

  logout(): void {
    const refreshToken = this.getRefreshToken();
    if (refreshToken) {
      this.http
        .post(`${environment.apiUrl}/auth/logout`, { refreshToken })
        .subscribe();
    }
    this.clearStorage();
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    this.refreshTimerSub?.unsubscribe();
    this.router.navigate(['/login']);
  }

  refreshTokens(): Observable<AuthTokens> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      return throwError(() => new Error('No refresh token available'));
    }
    return this.http
      .post<{ tokens: AuthTokens; user: AuthUser }>(
        `${environment.apiUrl}/auth/refresh`,
        { refreshToken }
      )
      .pipe(
        tap((response) => {
          this.storeTokens(response.tokens);
          this.storeUser(response.user);
          this.currentUserSubject.next(response.user);
          this.isAuthenticatedSubject.next(true);
        }),
        switchMap((response) => [response.tokens])
      );
  }

  hasRole(role: string): boolean {
    const user = this.currentUserSubject.value;
    return user?.role === role;
  }

  hasPermission(permission: string): boolean {
    const user = this.currentUserSubject.value;
    return user?.permissions?.includes(permission) ?? false;
  }

  hasAnyRole(roles: string[]): boolean {
    const user = this.currentUserSubject.value;
    return roles.some((r) => user?.role === r);
  }

  getAccessToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_KEY);
  }

  private storeTokens(tokens: AuthTokens): void {
    localStorage.setItem(this.TOKEN_KEY, tokens.accessToken);
    localStorage.setItem(this.REFRESH_KEY, tokens.refreshToken);
  }

  private storeUser(user: AuthUser): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  private getStoredUser(): AuthUser | null {
    const raw = localStorage.getItem(this.USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  private clearStorage(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_KEY);
    localStorage.removeItem(this.USER_KEY);
  }

  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000 < Date.now();
    } catch {
      return true;
    }
  }

  private scheduleTokenRefresh(token: string): void {
    this.refreshTimerSub?.unsubscribe();
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiresIn = payload.exp * 1000 - Date.now() - 60000; // refresh 1 min early
      if (expiresIn > 0) {
        this.refreshTimerSub = timer(expiresIn)
          .pipe(switchMap(() => this.refreshTokens()))
          .subscribe({ error: () => this.logout() });
      }
    } catch {
      // token parse failed, do nothing
    }
  }
}

// Updated: 2023-02-21

// Updated: 2023-06-08

// Updated: 2023-06-26

// Updated: 2023-07-15

// Updated: 2023-08-17

// Updated: 2023-08-25

// Updated: 2023-10-05

// Updated: 2023-11-29

// Updated: 2023-12-01

// Updated: 2023-12-21

// Updated: 2024-05-16

// Updated: 2024-07-17

// Updated: 2024-08-15

// Updated: 2024-11-05

// Updated: 2025-04-22

// Updated: 2025-06-29

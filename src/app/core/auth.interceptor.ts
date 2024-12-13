import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import {
  catchError,
  switchMap,
  filter,
  take,
  finalize,
} from 'rxjs/operators';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private isRefreshing = false;
  private refreshTokenSubject = new BehaviorSubject<string | null>(null);

  // URLs that should not have auth headers
  private readonly PUBLIC_URLS = ['/auth/login', '/auth/register'];

  constructor(private authService: AuthService, private router: Router) {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    if (this.isPublicUrl(request.url)) {
      return next.handle(request);
    }

    const token = this.authService.getAccessToken();
    if (token) {
      request = this.addTokenHeader(request, token);
    }

    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401 && !request.url.includes('/auth/refresh')) {
          return this.handle401Error(request, next);
        }
        return throwError(() => error);
      })
    );
  }

  private handle401Error(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    if (!this.isRefreshing) {
      this.isRefreshing = true;
      this.refreshTokenSubject.next(null);

      return this.authService.refreshTokens().pipe(
        switchMap((tokens) => {
          this.refreshTokenSubject.next(tokens.accessToken);
          return next.handle(this.addTokenHeader(request, tokens.accessToken));
        }),
        catchError((err) => {
          this.authService.logout();
          return throwError(() => err);
        }),
        finalize(() => {
          this.isRefreshing = false;
        })
      );
    }

    return this.refreshTokenSubject.pipe(
      filter((token) => token !== null),
      take(1),
      switchMap((token) => next.handle(this.addTokenHeader(request, token!)))
    );
  }

  private addTokenHeader(
    request: HttpRequest<unknown>,
    token: string
  ): HttpRequest<unknown> {
    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'X-Client-Version': '1.0.0',
      },
    });
  }

  private isPublicUrl(url: string): boolean {
    return this.PUBLIC_URLS.some((publicUrl) => url.includes(publicUrl));
  }
}

// Updated: 2023-06-15

// Updated: 2023-07-30

// Updated: 2023-08-07

// Updated: 2023-10-20

// Updated: 2023-11-07

// Updated: 2023-12-08

// Updated: 2024-01-05

// Updated: 2024-01-11

// Updated: 2024-03-19

// Updated: 2024-04-23

// Updated: 2024-06-03

// Updated: 2024-07-24

// Updated: 2024-08-15

// Updated: 2024-10-04

// Updated: 2024-10-29

// Updated: 2024-11-14

// Updated: 2024-12-13

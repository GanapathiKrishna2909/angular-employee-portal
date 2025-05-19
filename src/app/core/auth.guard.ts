import { Injectable } from '@angular/core';
import {
  CanActivate,
  CanActivateChild,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
  UrlTree,
} from '@angular/router';
import { Observable, map, take } from 'rxjs';
import { AuthService } from './auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate, CanActivateChild {
  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> {
    return this.checkAccess(route, state);
  }

  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> {
    return this.checkAccess(childRoute, state);
  }

  private checkAccess(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> {
    return this.authService.isAuthenticated$.pipe(
      take(1),
      map((isAuthenticated) => {
        if (!isAuthenticated) {
          return this.router.createUrlTree(['/login'], {
            queryParams: { returnUrl: state.url },
          });
        }

        const requiredRoles: string[] = route.data?.['roles'] ?? [];
        if (requiredRoles.length > 0) {
          const hasAccess = this.authService.hasAnyRole(requiredRoles);
          if (!hasAccess) {
            this.snackBar.open(
              'You do not have permission to access this page.',
              'Dismiss',
              { duration: 4000, panelClass: 'snack-error' }
            );
            return this.router.createUrlTree(['/dashboard']);
          }
        }

        return true;
      })
    );
  }
}

// Updated: 2023-03-07

// Updated: 2023-06-06

// Updated: 2023-08-11

// Updated: 2023-10-17

// Updated: 2023-11-01

// Updated: 2023-11-10

// Updated: 2024-04-09

// Updated: 2024-05-05

// Updated: 2024-05-09

// Updated: 2024-07-17

// Updated: 2024-10-29

// Updated: 2024-12-15

// Updated: 2025-01-10

// Updated: 2025-04-16

// Updated: 2025-04-26

// Updated: 2025-05-19

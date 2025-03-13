import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/auth.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(
        (m) => m.LoginComponent
      ),
  },
  {
    path: 'dashboard',
    canActivate: [AuthGuard],
    loadChildren: () =>
      import('./features/dashboard/dashboard.module').then(
        (m) => m.DashboardModule
      ),
  },
  {
    path: 'employees',
    canActivate: [AuthGuard],
    data: { roles: ['admin', 'hr_manager'] },
    loadChildren: () =>
      import('./features/employees/employees.module').then(
        (m) => m.EmployeesModule
      ),
  },
  {
    path: 'attendance',
    canActivate: [AuthGuard],
    loadChildren: () =>
      import('./features/attendance/attendance.module').then(
        (m) => m.AttendanceModule
      ),
  },
  {
    path: 'leave-management',
    canActivate: [AuthGuard],
    loadChildren: () =>
      import('./features/leave-management/leave-management.module').then(
        (m) => m.LeaveManagementModule
      ),
  },
  {
    path: 'reports',
    canActivate: [AuthGuard],
    data: { roles: ['admin', 'hr_manager'] },
    loadChildren: () =>
      import('./features/reports/reports.module').then(
        (m) => m.ReportsModule
      ),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./shared/not-found/not-found.component').then(
        (m) => m.NotFoundComponent
      ),
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'enabled',
      anchorScrolling: 'enabled',
      scrollOffset: [0, 64],
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}

// Updated: 2023-05-03

// Updated: 2023-06-28

// Updated: 2023-09-19

// Updated: 2023-09-20

// Updated: 2024-02-23

// Updated: 2024-03-13

// Updated: 2024-06-20

// Updated: 2024-10-22

// Updated: 2024-12-17

// Updated: 2025-01-28

// Updated: 2025-03-13

import {
  Component,
  Input,
  OnInit,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';
import { filter } from 'rxjs/operators';

import { AuthService } from '../../core/auth.service';

export interface NavItem {
  label: string;
  icon: string;
  route?: string;
  roles?: string[];
  children?: NavItem[];
  badge?: number;
  expanded?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatListModule,
    MatIconModule,
    MatTooltipModule,
    MatDividerModule,
  ],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent implements OnInit {
  @Input() collapsed = false;

  activeRoute = '';

  navItems: NavItem[] = [
    {
      label: 'Dashboard',
      icon: 'dashboard',
      route: '/dashboard',
    },
    {
      label: 'Employees',
      icon: 'people',
      roles: ['admin', 'hr_manager'],
      children: [
        { label: 'All Employees', icon: 'list', route: '/employees' },
        { label: 'Add Employee', icon: 'person_add', route: '/employees/new', roles: ['admin', 'hr_manager'] },
        { label: 'Departments', icon: 'account_tree', route: '/employees/departments', roles: ['admin', 'hr_manager'] },
      ],
      expanded: false,
    },
    {
      label: 'Attendance',
      icon: 'schedule',
      route: '/attendance',
    },
    {
      label: 'Leave Management',
      icon: 'event_busy',
      children: [
        { label: 'My Requests', icon: 'assignment', route: '/leave-management/requests' },
        { label: 'Approvals', icon: 'task_alt', route: '/leave-management/approvals', roles: ['admin', 'hr_manager', 'manager'] },
        { label: 'Leave Calendar', icon: 'calendar_month', route: '/leave-management/calendar' },
      ],
      expanded: false,
    },
    {
      label: 'Reports',
      icon: 'bar_chart',
      route: '/reports',
      roles: ['admin', 'hr_manager'],
    },
  ];

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.activeRoute = this.router.url;
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe((e: any) => {
        this.activeRoute = e.urlAfterRedirects;
      });
  }

  isVisible(item: NavItem): boolean {
    if (!item.roles || item.roles.length === 0) return true;
    return this.authService.hasAnyRole(item.roles);
  }

  isActive(route?: string): boolean {
    if (!route) return false;
    return this.activeRoute.startsWith(route);
  }

  toggleExpand(item: NavItem): void {
    item.expanded = !item.expanded;
  }
}

// Updated: 2023-02-27

// Updated: 2023-03-15

// Updated: 2023-04-19

// Updated: 2023-07-19

// Updated: 2023-08-15

// Updated: 2023-08-23

// Updated: 2023-12-27

// Updated: 2023-12-28

// Updated: 2024-01-17

// Updated: 2024-02-13

// Updated: 2024-08-02

// Updated: 2024-11-20

// Updated: 2024-12-16

// Updated: 2025-02-11

// Updated: 2025-02-21

// Updated: 2025-05-22

// Updated: 2025-06-13

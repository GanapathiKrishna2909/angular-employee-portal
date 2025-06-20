import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';

import { AuthService, AuthUser } from '../../core/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatBadgeModule,
    MatTooltipModule,
    MatDividerModule,
  ],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent implements OnInit, OnDestroy {
  @Input() isSidebarCollapsed = false;
  @Output() toggleSidebar = new EventEmitter<void>();

  currentUser: AuthUser | null = null;
  notificationCount = 0;
  currentDateTime = new Date();

  private destroy$ = new Subject<void>();

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.currentUser$
      .pipe(takeUntil(this.destroy$))
      .subscribe((user) => {
        this.currentUser = user;
      });

    // Simulate notification polling
    setInterval(() => {
      this.currentDateTime = new Date();
    }, 60000);
  }

  onToggleSidebar(): void {
    this.toggleSidebar.emit();
  }

  logout(): void {
    this.authService.logout();
  }

  getInitials(): string {
    if (!this.currentUser) return 'U';
    return `${this.currentUser.firstName[0]}${this.currentUser.lastName[0]}`.toUpperCase();
  }

  getRoleLabel(): string {
    const roleMap: Record<string, string> = {
      admin: 'Administrator',
      hr_manager: 'HR Manager',
      manager: 'Manager',
      employee: 'Employee',
    };
    return roleMap[this.currentUser?.role ?? ''] ?? 'User';
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

// Updated: 2023-02-24

// Updated: 2023-06-24

// Updated: 2023-07-31

// Updated: 2023-09-26

// Updated: 2023-12-28

// Updated: 2024-02-29

// Updated: 2024-08-05

// Updated: 2024-10-19

// Updated: 2025-01-07

// Updated: 2025-02-19

// Updated: 2025-02-20

// Updated: 2025-04-09

// Updated: 2025-04-12

// Updated: 2025-05-12

// Updated: 2025-05-26

// Updated: 2025-06-20

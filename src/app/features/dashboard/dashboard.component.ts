import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
} from '@angular/core';
import { Subject, forkJoin, takeUntil } from 'rxjs';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';

import { ApiService } from '../../core/api.service';
import { AuthService } from '../../core/auth.service';

export interface KpiCard {
  title: string;
  value: number | string;
  change: number;
  changeLabel: string;
  icon: string;
  iconBg: string;
  trend: 'up' | 'down' | 'neutral';
}

export interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  onLeave: number;
  newHires: number;
  attendanceRate: number;
  pendingLeaveRequests: number;
  turnoverRate: number;
  avgTenureYears: number;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit, OnDestroy {
  kpiCards: KpiCard[] = [];
  isLoading = true;
  stats: DashboardStats | null = null;
  currentUserName = '';

  // Headcount by department chart
  deptChartData: ChartData<'doughnut'> = {
    labels: [],
    datasets: [{ data: [], backgroundColor: [] }],
  };
  deptChartType: ChartType = 'doughnut';
  deptChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: { position: 'right' },
      title: { display: true, text: 'Headcount by Department' },
    },
  };

  // Monthly attendance chart
  attendanceChartData: ChartData<'bar'> = {
    labels: [],
    datasets: [
      { label: 'Present', data: [], backgroundColor: '#4caf50' },
      { label: 'Absent', data: [], backgroundColor: '#f44336' },
      { label: 'Late', data: [], backgroundColor: '#ff9800' },
    ],
  };
  attendanceChartType: ChartType = 'bar';
  attendanceChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Monthly Attendance Overview' },
    },
    scales: {
      y: { beginAtZero: true, max: 100, title: { display: true, text: '%' } },
    },
  };

  // Leave trend line chart
  leaveTrendData: ChartData<'line'> = {
    labels: [],
    datasets: [
      { label: 'Leave Requests', data: [], borderColor: '#2196f3', fill: false, tension: 0.3 },
      { label: 'Approved', data: [], borderColor: '#4caf50', fill: false, tension: 0.3 },
    ],
  };
  leaveTrendType: ChartType = 'line';
  leaveTrendOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: { legend: { position: 'top' }, title: { display: true, text: 'Leave Requests Trend' } },
  };

  recentActivity: Array<{ text: string; time: string; icon: string }> = [];

  private destroy$ = new Subject<void>();

  constructor(
    private apiService: ApiService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$
      .pipe(takeUntil(this.destroy$))
      .subscribe((user) => {
        this.currentUserName = user ? `${user.firstName} ${user.lastName}` : '';
      });

    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    this.isLoading = true;
    forkJoin({
      stats: this.apiService.get<DashboardStats>('dashboard/stats'),
      deptChart: this.apiService.get<any>('dashboard/headcount-by-dept'),
      attendance: this.apiService.get<any>('dashboard/attendance-monthly'),
      leaveTrend: this.apiService.get<any>('dashboard/leave-trend'),
      activity: this.apiService.get<any>('dashboard/activity'),
    })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: ({ stats, deptChart, attendance, leaveTrend, activity }) => {
          this.stats = stats.data;
          this.buildKpiCards(stats.data);
          this.buildDeptChart(deptChart.data);
          this.buildAttendanceChart(attendance.data);
          this.buildLeaveTrend(leaveTrend.data);
          this.recentActivity = activity.data.items;
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.isLoading = false;
          this.loadMockData();
          this.cdr.markForCheck();
        },
      });
  }

  private buildKpiCards(stats: DashboardStats): void {
    this.kpiCards = [
      {
        title: 'Total Employees',
        value: stats.totalEmployees,
        change: 3.2,
        changeLabel: 'vs last month',
        icon: 'people',
        iconBg: '#e3f2fd',
        trend: 'up',
      },
      {
        title: 'Attendance Rate',
        value: `${stats.attendanceRate}%`,
        change: 1.1,
        changeLabel: 'vs last week',
        icon: 'schedule',
        iconBg: '#e8f5e9',
        trend: 'up',
      },
      {
        title: 'On Leave Today',
        value: stats.onLeave,
        change: -2,
        changeLabel: 'vs yesterday',
        icon: 'event_busy',
        iconBg: '#fff8e1',
        trend: 'down',
      },
      {
        title: 'Pending Approvals',
        value: stats.pendingLeaveRequests,
        change: 5,
        changeLabel: 'new today',
        icon: 'pending_actions',
        iconBg: '#fce4ec',
        trend: 'neutral',
      },
    ];
  }

  private buildDeptChart(data: any): void {
    this.deptChartData = {
      labels: data.labels,
      datasets: [{ data: data.values, backgroundColor: data.colors }],
    };
  }

  private buildAttendanceChart(data: any): void {
    this.attendanceChartData = {
      labels: data.months,
      datasets: [
        { label: 'Present', data: data.present, backgroundColor: '#4caf50' },
        { label: 'Absent', data: data.absent, backgroundColor: '#f44336' },
        { label: 'Late', data: data.late, backgroundColor: '#ff9800' },
      ],
    };
  }

  private buildLeaveTrend(data: any): void {
    this.leaveTrendData = {
      labels: data.labels,
      datasets: [
        { label: 'Leave Requests', data: data.requests, borderColor: '#2196f3', fill: false, tension: 0.3 },
        { label: 'Approved', data: data.approved, borderColor: '#4caf50', fill: false, tension: 0.3 },
      ],
    };
  }

  private loadMockData(): void {
    this.kpiCards = [
      { title: 'Total Employees', value: 248, change: 3.2, changeLabel: 'vs last month', icon: 'people', iconBg: '#e3f2fd', trend: 'up' },
      { title: 'Attendance Rate', value: '94.2%', change: 1.1, changeLabel: 'vs last week', icon: 'schedule', iconBg: '#e8f5e9', trend: 'up' },
      { title: 'On Leave Today', value: 12, change: -2, changeLabel: 'vs yesterday', icon: 'event_busy', iconBg: '#fff8e1', trend: 'down' },
      { title: 'Pending Approvals', value: 7, change: 5, changeLabel: 'new today', icon: 'pending_actions', iconBg: '#fce4ec', trend: 'neutral' },
    ];
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

// Updated: 2023-02-17

// Updated: 2023-03-15

// Updated: 2023-05-02

// Updated: 2023-05-19

// Updated: 2023-07-20

// Updated: 2023-09-19

// Updated: 2023-10-11

// Updated: 2023-10-12

// Updated: 2024-03-21

// Updated: 2024-06-13

// Updated: 2024-08-05

// Updated: 2025-01-03

// Updated: 2025-01-30

// Updated: 2025-06-13

import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, combineLatest } from 'rxjs';
import { takeUntil, switchMap, tap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { EmployeeService } from '../employee.service';
import { Employee } from '../employee.model';
import { AttendanceService } from '../../attendance/attendance.service';
import { LeaveService } from '../../leave-management/leave.service';

@Component({
  selector: 'app-employee-detail',
  templateUrl: './employee-detail.component.html',
  styleUrls: ['./employee-detail.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EmployeeDetailComponent implements OnInit, OnDestroy {
  employee: Employee | null = null;
  attendanceSummary: any = null;
  leaveBalance: any = null;
  loading = true;
  error: string | null = null;
  activeTab: 'overview' | 'attendance' | 'leaves' | 'documents' = 'overview';

  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService,
    private attendanceService: AttendanceService,
    private leaveService: LeaveService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(
      takeUntil(this.destroy$),
      switchMap(params => {
        const id = params.get('id');
        if (!id) {
          this.router.navigate(['/employees']);
          return of(null);
        }
        this.loading = true;
        this.error = null;
        return combineLatest([
          this.employeeService.getEmployeeById(id),
          this.attendanceService.getAttendanceSummary(id),
          this.leaveService.getLeaveBalance(id)
        ]).pipe(
          catchError(err => {
            this.error = 'Failed to load employee data.';
            this.loading = false;
            this.cdr.markForCheck();
            return of(null);
          })
        );
      })
    ).subscribe(result => {
      if (result) {
        const [employee, attendance, leaveBalance] = result as [Employee, any, any];
        this.employee = employee;
        this.attendanceSummary = attendance;
        this.leaveBalance = leaveBalance;
      }
      this.loading = false;
      this.cdr.markForCheck();
    });
  }

  setActiveTab(tab: 'overview' | 'attendance' | 'leaves' | 'documents'): void {
    this.activeTab = tab;
  }

  editEmployee(): void {
    if (this.employee) {
      this.router.navigate(['/employees', this.employee._id, 'edit']);
    }
  }

  goBack(): void {
    this.router.navigate(['/employees']);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

// Updated: 2023-08-21

// Updated: 2023-12-03

// Updated: 2024-01-08

// Updated: 2024-01-30

// Updated: 2024-02-02

// Updated: 2024-03-07

// Updated: 2024-03-13

// Updated: 2024-03-14

// Updated: 2024-04-02

// Updated: 2024-06-13

// Updated: 2024-09-02

// Updated: 2024-09-16

// Updated: 2024-09-20

// Updated: 2024-12-04

// Updated: 2025-01-13

// Updated: 2025-01-30

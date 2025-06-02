import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

import { LeaveService, LeaveBalance, CreateLeaveRequestDto, LeaveType } from '../leave.service';
import { AuthService } from '../../../core/auth.service';

@Component({
  selector: 'app-leave-request',
  templateUrl: './leave-request.component.html',
  styleUrls: ['./leave-request.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeaveRequestComponent implements OnInit, OnDestroy {
  leaveForm!: FormGroup;
  leaveBalance: LeaveBalance | null = null;
  isSubmitting = false;
  isLoadingBalance = true;
  currentEmployeeId = '';

  leaveTypes: { value: LeaveType; label: string }[] = [
    { value: 'annual', label: 'Annual Leave' },
    { value: 'sick', label: 'Sick Leave' },
    { value: 'maternity', label: 'Maternity Leave' },
    { value: 'paternity', label: 'Paternity Leave' },
    { value: 'emergency', label: 'Emergency Leave' },
    { value: 'unpaid', label: 'Unpaid Leave' },
  ];

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private leaveService: LeaveService,
    private authService: AuthService,
    private snackBar: MatSnackBar,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.authService.currentUser$.pipe(takeUntil(this.destroy$)).subscribe((user) => {
      if (user) {
        this.currentEmployeeId = user.id;
        this.loadLeaveBalance(user.id);
      }
    });

    // Recalculate days when dates change
    this.leaveForm.get('startDate')?.valueChanges.pipe(takeUntil(this.destroy$)).subscribe(() => this.calculateDays());
    this.leaveForm.get('endDate')?.valueChanges.pipe(takeUntil(this.destroy$)).subscribe(() => this.calculateDays());
  }

  private initForm(): void {
    this.leaveForm = this.fb.group({
      leaveType: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      reason: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
      totalDays: [{ value: 0, disabled: true }],
    }, { validators: this.dateRangeValidator });
  }

  private dateRangeValidator(group: FormGroup): { [key: string]: boolean } | null {
    const start = group.get('startDate')?.value;
    const end = group.get('endDate')?.value;
    if (start && end && new Date(start) > new Date(end)) {
      return { dateRange: true };
    }
    return null;
  }

  private calculateDays(): void {
    const start = this.leaveForm.get('startDate')?.value;
    const end = this.leaveForm.get('endDate')?.value;
    if (start && end) {
      const startDate = new Date(start);
      const endDate = new Date(end);
      if (startDate <= endDate) {
        let days = 0;
        const current = new Date(startDate);
        while (current <= endDate) {
          const dayOfWeek = current.getDay();
          if (dayOfWeek !== 0 && dayOfWeek !== 6) days++;
          current.setDate(current.getDate() + 1);
        }
        this.leaveForm.get('totalDays')?.setValue(days);
      }
    }
  }

  private loadLeaveBalance(employeeId: string): void {
    this.isLoadingBalance = true;
    this.leaveService.getLeaveBalance(employeeId).pipe(takeUntil(this.destroy$)).subscribe({
      next: (res) => {
        this.leaveBalance = res.data;
        this.isLoadingBalance = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.isLoadingBalance = false;
        this.cdr.markForCheck();
      },
    });
  }

  getBalanceForType(type: LeaveType): { used: number; remaining: number; total: number } | null {
    if (!this.leaveBalance || !(type in this.leaveBalance)) return null;
    return (this.leaveBalance as any)[type];
  }

  submit(): void {
    if (this.leaveForm.invalid) {
      this.leaveForm.markAllAsTouched();
      return;
    }

    const val = this.leaveForm.getRawValue();
    const dto: CreateLeaveRequestDto = {
      leaveType: val.leaveType,
      startDate: val.startDate,
      endDate: val.endDate,
      reason: val.reason,
    };

    this.isSubmitting = true;
    this.cdr.markForCheck();

    this.leaveService.createLeaveRequest(dto).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.snackBar.open('Leave request submitted successfully!', 'Close', { duration: 3000 });
        this.router.navigate(['/leave-management/requests']);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.snackBar.open(err.message || 'Submission failed', 'Close', { duration: 4000 });
        this.cdr.markForCheck();
      },
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

// Updated: 2023-05-31

// Updated: 2023-06-19

// Updated: 2023-09-22

// Updated: 2023-10-17

// Updated: 2024-01-22

// Updated: 2024-01-29

// Updated: 2024-03-09

// Updated: 2024-06-23

// Updated: 2024-11-15

// Updated: 2024-12-04

// Updated: 2024-12-14

// Updated: 2025-01-06

// Updated: 2025-01-09

// Updated: 2025-02-14

// Updated: 2025-05-23

// Updated: 2025-06-02

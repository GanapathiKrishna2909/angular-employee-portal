import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
} from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { FormControl } from '@angular/forms';

import { LeaveService, LeaveRequest, LeaveStatus } from '../leave.service';

@Component({
  selector: 'app-leave-approval',
  templateUrl: './leave-approval.component.html',
  styleUrls: ['./leave-approval.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeaveApprovalComponent implements OnInit, OnDestroy {
  displayedColumns = ['employee', 'leaveType', 'startDate', 'endDate', 'days', 'reason', 'submittedAt', 'actions'];
  dataSource = new MatTableDataSource<LeaveRequest>();
  totalRequests = 0;
  isLoading = false;
  processingId: string | null = null;
  statusFilter = new FormControl('pending');

  statusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' },
    { value: '', label: 'All' },
  ];

  private destroy$ = new Subject<void>();

  constructor(
    private leaveService: LeaveService,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadRequests();
    this.statusFilter.valueChanges.pipe(takeUntil(this.destroy$)).subscribe(() => this.loadRequests());
  }

  loadRequests(): void {
    this.isLoading = true;
    this.cdr.markForCheck();

    this.leaveService
      .getLeaveRequests({ status: this.statusFilter.value || undefined })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.dataSource.data = res.data.requests;
          this.totalRequests = res.data.total;
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.isLoading = false;
          this.cdr.markForCheck();
        },
      });
  }

  approve(request: LeaveRequest): void {
    this.processingId = request.id;
    this.leaveService.approveLeaveRequest(request.id).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.processingId = null;
        this.snackBar.open(`Leave request approved for ${request.employeeName}`, 'Close', { duration: 3000 });
        this.loadRequests();
      },
      error: (err) => {
        this.processingId = null;
        this.snackBar.open(err.message || 'Approval failed', 'Close', { duration: 4000 });
        this.cdr.markForCheck();
      },
    });
  }

  reject(request: LeaveRequest): void {
    const reason = prompt(`Reason for rejecting ${request.employeeName}'s request:`);
    if (!reason) return;

    this.processingId = request.id;
    this.leaveService.rejectLeaveRequest(request.id, reason).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.processingId = null;
        this.snackBar.open('Leave request rejected', 'Close', { duration: 3000 });
        this.loadRequests();
      },
      error: (err) => {
        this.processingId = null;
        this.snackBar.open(err.message || 'Rejection failed', 'Close', { duration: 4000 });
        this.cdr.markForCheck();
      },
    });
  }

  getStatusClass(status: LeaveStatus): string {
    const map: Record<LeaveStatus, string> = {
      pending: 'badge-pending',
      approved: 'badge-approved',
      rejected: 'badge-rejected',
      cancelled: 'badge-cancelled',
    };
    return map[status];
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

// Updated: 2023-04-23

// Updated: 2023-05-15

// Updated: 2023-05-16

// Updated: 2023-06-02

// Updated: 2023-08-09

// Updated: 2023-09-23

// Updated: 2023-09-23

// Updated: 2023-12-06

// Updated: 2024-01-08

// Updated: 2024-02-19

// Updated: 2024-03-19

// Updated: 2024-03-20

// Updated: 2024-04-25

// Updated: 2024-05-15

// Updated: 2024-07-25

// Updated: 2024-07-30

// Updated: 2024-09-23

// Updated: 2025-05-02

// Updated: 2025-05-15

// Updated: 2025-05-22

// Updated: 2025-06-18

// Updated: 2025-06-25

// Updated: 2025-06-26

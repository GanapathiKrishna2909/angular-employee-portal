import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
} from '@angular/core';
import { FormControl } from '@angular/forms';
import { Subject, takeUntil, debounceTime } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';

import { AttendanceService, AttendanceRecord, AttendanceFilter } from './attendance.service';

@Component({
  selector: 'app-attendance',
  templateUrl: './attendance.component.html',
  styleUrls: ['./attendance.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AttendanceComponent implements OnInit, OnDestroy {
  displayedColumns = ['employee', 'date', 'checkIn', 'checkOut', 'workHours', 'overtime', 'status', 'actions'];
  dataSource = new MatTableDataSource<AttendanceRecord>();
  totalRecords = 0;
  isLoading = false;

  dateFromControl = new FormControl(this.getMonthStart());
  dateToControl = new FormControl(new Date());
  statusFilter = new FormControl('');
  searchControl = new FormControl('');

  currentFilters: AttendanceFilter = {
    startDate: this.formatDate(this.getMonthStart()),
    endDate: this.formatDate(new Date()),
    page: 1,
    limit: 25,
  };

  statusOptions = [
    { value: '', label: 'All' },
    { value: 'present', label: 'Present' },
    { value: 'absent', label: 'Absent' },
    { value: 'late', label: 'Late' },
    { value: 'half_day', label: 'Half Day' },
  ];

  private destroy$ = new Subject<void>();

  constructor(
    private attendanceService: AttendanceService,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadAttendance();
    this.setupFilters();
  }

  private setupFilters(): void {
    this.dateFromControl.valueChanges.pipe(takeUntil(this.destroy$)).subscribe((v) => {
      if (v) this.currentFilters.startDate = this.formatDate(v);
      this.loadAttendance();
    });

    this.dateToControl.valueChanges.pipe(takeUntil(this.destroy$)).subscribe((v) => {
      if (v) this.currentFilters.endDate = this.formatDate(v);
      this.loadAttendance();
    });

    this.statusFilter.valueChanges.pipe(takeUntil(this.destroy$)).subscribe((v) => {
      this.currentFilters.status = v || undefined;
      this.loadAttendance();
    });

    this.searchControl.valueChanges
      .pipe(debounceTime(400), takeUntil(this.destroy$))
      .subscribe((v) => {
        this.loadAttendance();
      });
  }

  loadAttendance(): void {
    this.isLoading = true;
    this.cdr.markForCheck();

    this.attendanceService
      .getAttendance(this.currentFilters)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.dataSource.data = res.data.records;
          this.totalRecords = res.data.total;
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: (err) => {
          this.isLoading = false;
          this.snackBar.open('Failed to load attendance records', 'Close', { duration: 4000 });
          this.cdr.markForCheck();
        },
      });
  }

  getStatusClass(status: string): string {
    const classes: Record<string, string> = {
      present: 'status-present',
      absent: 'status-absent',
      late: 'status-late',
      half_day: 'status-half',
      holiday: 'status-holiday',
    };
    return classes[status] ?? '';
  }

  formatWorkHours(hours: number): string {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h}h ${m}m`;
  }

  exportData(): void {
    this.attendanceService.exportAttendance(this.currentFilters).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `attendance-${Date.now()}.xlsx`;
        a.click();
        URL.revokeObjectURL(url);
      },
    });
  }

  private getMonthStart(): Date {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

// Updated: 2023-02-20

// Updated: 2023-02-28

// Updated: 2023-03-01

// Updated: 2023-03-23

// Updated: 2023-07-31

// Updated: 2023-08-21

// Updated: 2023-08-27

// Updated: 2023-10-01

// Updated: 2023-10-12

// Updated: 2023-12-08

// Updated: 2023-12-26

// Updated: 2023-12-28

// Updated: 2023-12-29

// Updated: 2024-02-16

// Updated: 2024-04-22

// Updated: 2024-06-11

// Updated: 2024-07-03

// Updated: 2024-08-14

// Updated: 2024-08-14

// Updated: 2024-09-04

// Updated: 2024-09-19

// Updated: 2024-09-20

// Updated: 2024-11-01

// Updated: 2025-02-19

// Updated: 2025-04-06

// Updated: 2025-04-22

// Updated: 2025-05-23

// Updated: 2025-06-12
